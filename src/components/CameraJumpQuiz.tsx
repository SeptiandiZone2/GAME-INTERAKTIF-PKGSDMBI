import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CameraOff,
  CheckCircle2,
  Eye,
  EyeOff,
  Hand,
  Heart,
  RefreshCw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Chapter, Question } from '../data/curriculum';
import { playChargeTick, playSFX, speakEnglish } from '../utils/audio';

interface CameraJumpQuizProps {
  chapter: Chapter;
  onExit: () => void;
  onSwitchToTouch: () => void;
  onEarnCoins: (amount: number) => void;
  onComplete: (mistakes: number) => void;
}

interface BinaryChoice {
  label: string;
  icon: string;
}

interface PreparedRound {
  left: BinaryChoice;
  right: BinaryChoice;
  correctSide: 'left' | 'right';
}

const PROC_W = 160;
const PROC_H = 120;
const SENS_LABELS: Record<number, string> = {
  1: 'Rendah (Kelas Ramai)',
  2: 'Agak Rendah',
  3: 'Sedang (Disarankan)',
  4: 'Tinggi',
  5: 'Sangat Sensitif',
};

function buildBinaryRound(q: Question): PreparedRound {
  let correctOpt: BinaryChoice;
  let wrongOpt: BinaryChoice;

  if (q.camPair) {
    correctOpt = q.camPair.correct;
    wrongOpt = q.camPair.wrong;
  } else if (q.options && q.options.length >= 2) {
    const foundCorrect = q.options.find((o) => o.correct) ?? q.options[0];
    const wrongs = q.options.filter((o) => !o.correct);
    const chosenWrong = wrongs[Math.floor(Math.random() * wrongs.length)] ?? q.options[1];
    correctOpt = { label: foundCorrect.label, icon: foundCorrect.icon };
    wrongOpt = { label: chosenWrong.label, icon: chosenWrong.icon };
  } else {
    correctOpt = { label: q.answer || q.speak, icon: '✅' };
    wrongOpt = { label: 'Coba lagi', icon: '❌' };
  }

  const putCorrectOnLeft = Math.random() < 0.5;
  return {
    left: putCorrectOnLeft ? correctOpt : wrongOpt,
    right: putCorrectOnLeft ? wrongOpt : correctOpt,
    correctSide: putCorrectOnLeft ? 'left' : 'right',
  };
}

export function CameraJumpQuiz({
  chapter,
  onExit,
  onSwitchToTouch,
  onEarnCoins,
  onComplete,
}: CameraJumpQuizProps) {
  const [qIdx, setQIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [mistakes, setMistakes] = useState(0);
  const [sensitivity, setSensitivity] = useState(3);
  const [showMotionTrail, setShowMotionTrail] = useState(true);

  const [camStatus, setCamStatus] = useState<'requesting' | 'active' | 'error' | 'manual'>(
    'requesting'
  );
  const [camErrorMsg, setCamErrorMsg] = useState('');

  const [leftEnergyUI, setLeftEnergyUI] = useState(0);
  const [rightEnergyUI, setRightEnergyUI] = useState(0);
  const [leftMotionMeter, setLeftMotionMeter] = useState(0);
  const [rightMotionMeter, setRightMotionMeter] = useState(0);

  const [centerBanner, setCenterBanner] = useState<string>('Menyiapkan Kamera PID...');
  const [zoneFeedback, setZoneFeedback] = useState<{
    side: 'left' | 'right';
    result: 'correct' | 'wrong';
  } | null>(null);
  const [bottomBanner, setBottomBanner] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const prevGrayRef = useRef<Uint8Array | null>(null);

  // Refs for smooth 60fps loop without re-subscribing
  const lockedRef = useRef<boolean>(true);
  const leftEnergyRef = useRef<number>(0);
  const rightEnergyRef = useRef<number>(0);
  const lastTickTimeRef = useRef<number>(0);
  const sensitivityRef = useRef<number>(sensitivity);
  const showMotionTrailRef = useRef<boolean>(showMotionTrail);
  const mistakesRef = useRef<number>(0);
  const qIdxRef = useRef<number>(0);
  const roundRef = useRef<PreparedRound | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    sensitivityRef.current = sensitivity;
  }, [sensitivity]);

  useEffect(() => {
    showMotionTrailRef.current = showMotionTrail;
  }, [showMotionTrail]);

  useEffect(() => {
    mistakesRef.current = mistakes;
  }, [mistakes]);

  useEffect(() => {
    qIdxRef.current = qIdx;
  }, [qIdx]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const q = chapter.questions[qIdx];

  // Prepare 2 choices for the current question
  const currentRound = useMemo(() => buildBinaryRound(q), [q]);
  useEffect(() => {
    roundRef.current = currentRound;
  }, [currentRound]);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    prevGrayRef.current = null;
  }, []);

  const handleAnswerSelected = useCallback(
    (chosenSide: 'left' | 'right') => {
      if (lockedRef.current || !roundRef.current) return;
      lockedRef.current = true;

      const activeQ = chapter.questions[qIdxRef.current];
      const isCorrect = chosenSide === roundRef.current.correctSide;

      if (isCorrect) {
        setZoneFeedback({ side: chosenSide, result: 'correct' });
        setCenterBanner('BENAR! HEBAT! (+15 Koin)');
        setBottomBanner({
          kind: 'success',
          text: `${activeQ.explain} Melanjutkan otomatis ke soal berikutnya...`,
        });
        playSFX('correct');
        speakEnglish(activeQ.speak);
        onEarnCoins(15);

        scheduleTimer(() => {
          const nextIdx = qIdxRef.current + 1;
          if (nextIdx < chapter.questions.length) {
            setQIdx(nextIdx);
          } else {
            stopCamera();
            onComplete(mistakesRef.current);
          }
        }, 2300);
      } else {
        setZoneFeedback({ side: chosenSide, result: 'wrong' });
        setCenterBanner('UPS! LONCAT KE SISI SATUNYA!');
        setBottomBanner({
          kind: 'error',
          text: 'Belum tepat! Berdiri sebentar lalu loncat ke sisi satunya ya.',
        });
        playSFX('wrong');
        setMistakes((m) => m + 1);
        setHearts((h) => Math.max(0, h - 1));

        scheduleTimer(() => {
          setZoneFeedback(null);
          leftEnergyRef.current = 0;
          rightEnergyRef.current = 0;
          setLeftEnergyUI(0);
          setRightEnergyUI(0);
          setCenterBanner('');
          prevGrayRef.current = null;
          lockedRef.current = false;
        }, 1450);
      }
    },
    [chapter.questions, onComplete, onEarnCoins, scheduleTimer, stopCamera]
  );

  // Start round countdown whenever question changes
  useEffect(() => {
    clearScheduledTimers();
    lockedRef.current = true;
    leftEnergyRef.current = 0;
    rightEnergyRef.current = 0;
    setLeftEnergyUI(0);
    setRightEnergyUI(0);
    setZoneFeedback(null);
    setBottomBanner(null);

    if (q.type === 'listen') {
      scheduleTimer(() => speakEnglish(q.speak), 300);
    }

    setCenterBanner('Berdiri di tengah... 2');
    playSFX('countdown');

    scheduleTimer(() => {
      setCenterBanner('Bersiap... 1');
      playSFX('countdown');
    }, 850);

    scheduleTimer(() => {
      setCenterBanner('LONCAT SEKARANG!');
      playSFX('go');
      prevGrayRef.current = null;
      lockedRef.current = false;

      scheduleTimer(() => {
        if (!lockedRef.current) {
          setCenterBanner('');
        }
      }, 900);
    }, 1700);

    return () => {
      clearScheduledTimers();
    };
  }, [qIdx, q.type, q.speak, clearScheduledTimers, scheduleTimer]);

  // Camera initialization + motion detection loop
  const startCamera = useCallback(async () => {
    stopCamera();
    setCamStatus('requesting');
    setCamErrorMsg('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCamStatus('error');
      setCamErrorMsg(
        'Browser ini tidak mendukung akses kamera atau koneksi belum menggunakan HTTPS.'
      );
      return;
    }

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      }

      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) return;

      video.srcObject = stream;
      await video.play();
      setCamStatus('active');

      // Offscreen processing canvas for ultra-fast frame differencing
      const procCanvas = document.createElement('canvas');
      procCanvas.width = PROC_W;
      procCanvas.height = PROC_H;
      const procCtx = procCanvas.getContext('2d', { willReadFrequently: true });

      // Overlay canvas for golden motion highlight sparks
      const trailCanvas = document.createElement('canvas');
      trailCanvas.width = PROC_W;
      trailCanvas.height = PROC_H;
      const trailCtx = trailCanvas.getContext('2d');

      const loop = () => {
        if (!streamRef.current) return;
        const dispCanvas = displayCanvasRef.current;
        const vid = videoRef.current;

        if (dispCanvas && vid && vid.readyState >= 2 && procCtx && trailCtx) {
          const targetW = dispCanvas.clientWidth || 960;
          const targetH = dispCanvas.clientHeight || 540;
          if (dispCanvas.width !== targetW || dispCanvas.height !== targetH) {
            dispCanvas.width = targetW;
            dispCanvas.height = targetH;
          }

          const dispCtx = dispCanvas.getContext('2d');
          if (dispCtx) {
            // Draw mirrored video frame
            dispCtx.save();
            dispCtx.translate(dispCanvas.width, 0);
            dispCtx.scale(-1, 1);
            dispCtx.drawImage(vid, 0, 0, dispCanvas.width, dispCanvas.height);
            dispCtx.restore();

            // Draw mirrored downscaled frame for motion analysis
            procCtx.save();
            procCtx.translate(PROC_W, 0);
            procCtx.scale(-1, 1);
            procCtx.drawImage(vid, 0, 0, PROC_W, PROC_H);
            procCtx.restore();

            const frameData = procCtx.getImageData(0, 0, PROC_W, PROC_H).data;
            const currGray = new Uint8Array(PROC_W * PROC_H);
            const prevGray = prevGrayRef.current;

            const sens = sensitivityRef.current;
            const pixelDiffThresh = 42 - sens * 4;
            const trailImg = showMotionTrailRef.current
              ? trailCtx.createImageData(PROC_W, PROC_H)
              : null;

            let leftCount = 0;
            let rightCount = 0;

            const leftBoundary = Math.floor(PROC_W * 0.42);
            const rightBoundary = Math.floor(PROC_W * 0.58);

            for (let y = 0; y < PROC_H; y++) {
              for (let x = 0; x < PROC_W; x++) {
                const idx = y * PROC_W + x;
                const p = idx * 4;
                const gray = (frameData[p] * 3 + frameData[p + 1] * 6 + frameData[p + 2]) / 10;
                currGray[idx] = gray;

                if (prevGray && Math.abs(gray - prevGray[idx]) > pixelDiffThresh) {
                  if (x < leftBoundary) {
                    leftCount++;
                    if (trailImg) {
                      trailImg.data[p] = 56;
                      trailImg.data[p + 1] = 189;
                      trailImg.data[p + 2] = 248;
                      trailImg.data[p + 3] = 175;
                    }
                  } else if (x > rightBoundary) {
                    rightCount++;
                    if (trailImg) {
                      trailImg.data[p] = 251;
                      trailImg.data[p + 1] = 113;
                      trailImg.data[p + 2] = 133;
                      trailImg.data[p + 3] = 175;
                    }
                  }
                }
              }
            }

            prevGrayRef.current = currGray;

            if (trailImg) {
              trailCtx.putImageData(trailImg, 0, 0);
              dispCtx.drawImage(trailCanvas, 0, 0, dispCanvas.width, dispCanvas.height);
            }

            const zonePixels = leftBoundary * PROC_H;
            const leftRatio = leftCount / zonePixels;
            const rightRatio = rightCount / zonePixels;

            setLeftMotionMeter(Math.min(100, Math.round(leftRatio * 500)));
            setRightMotionMeter(Math.min(100, Math.round(rightRatio * 500)));

            if (!lockedRef.current) {
              const triggerMin = 0.042 - sens * 0.0055;
              const chargeGain = 155 + sens * 48;

              if (leftRatio > triggerMin && leftRatio > rightRatio * 1.15) {
                leftEnergyRef.current = Math.min(100, leftEnergyRef.current + leftRatio * chargeGain);
                rightEnergyRef.current = Math.max(0, rightEnergyRef.current - 5.5);
              } else if (rightRatio > triggerMin && rightRatio > leftRatio * 1.15) {
                rightEnergyRef.current = Math.min(
                  100,
                  rightEnergyRef.current + rightRatio * chargeGain
                );
                leftEnergyRef.current = Math.max(0, leftEnergyRef.current - 5.5);
              } else {
                leftEnergyRef.current = Math.max(0, leftEnergyRef.current - 3.2);
                rightEnergyRef.current = Math.max(0, rightEnergyRef.current - 3.2);
              }

              const lInt = Math.round(leftEnergyRef.current);
              const rInt = Math.round(rightEnergyRef.current);
              setLeftEnergyUI(lInt);
              setRightEnergyUI(rInt);

              // Subtle rising audio feedback while charging
              const activePeak = Math.max(lInt, rInt);
              const now = performance.now();
              if (activePeak > 18 && activePeak < 100 && now - lastTickTimeRef.current > 190) {
                lastTickTimeRef.current = now;
                playChargeTick(activePeak);
              }

              if (leftEnergyRef.current >= 100) {
                handleAnswerSelected('left');
              } else if (rightEnergyRef.current >= 100) {
                handleAnswerSelected('right');
              }
            }
          }
        }

        rafRef.current = requestAnimationFrame(loop);
      };

      rafRef.current = requestAnimationFrame(loop);
    } catch (err) {
      const errorName = err instanceof Error ? err.name : 'UnknownError';
      setCamStatus('error');
      setCamErrorMsg(
        `Izin kamera belum aktif (${errorName}). Pastikan klik "Izinkan / Allow" pada pop-up kamera browser, atau tekan tombol "Main Tanpa Kamera" untuk langsung menyentuh sisi Kiri/Kanan di layar PID.`
      );
    }
  }, [handleAnswerSelected, stopCamera]);

  useEffect(() => {
    startCamera();
    return () => {
      stopCamera();
      clearScheduledTimers();
    };
  }, [startCamera, stopCamera, clearScheduledTimers]);

  // Keyboard arrow support for teacher / operator
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        leftEnergyRef.current = 100;
        setLeftEnergyUI(100);
        handleAnswerSelected('left');
      } else if (e.key === 'ArrowRight') {
        rightEnergyRef.current = 100;
        setRightEnergyUI(100);
        handleAnswerSelected('right');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswerSelected]);

  const handleManualPick = (side: 'left' | 'right') => {
    if (lockedRef.current) return;
    if (side === 'left') {
      leftEnergyRef.current = 100;
      setLeftEnergyUI(100);
    } else {
      rightEnergyRef.current = 100;
      setRightEnergyUI(100);
    }
    handleAnswerSelected(side);
  };

  const progressPct = Math.round((qIdx / chapter.questions.length) * 100);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 lg:py-6">
      {/* Top PID HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onExit();
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Peta</span>
          </button>
          <span className="font-display text-base font-bold text-slate-900">
            {chapter.icon} Mode Kamera Loncat PID · {chapter.title}
          </span>
        </div>

        <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
          <span className="whitespace-nowrap text-sm font-semibold text-slate-600 tabular-nums">
            Soal {qIdx + 1}/{chapter.questions.length}
          </span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-sky-600 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" aria-label={`Nyawa tersisa ${hearts} dari 3`}>
            {[0, 1, 2].map((i) => (
              <Heart
                key={i}
                className={`h-5 w-5 ${
                  i < hearts ? 'fill-rose-500 text-rose-500' : 'fill-slate-200 text-slate-300'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onSwitchToTouch();
            }}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-50 px-3 py-1.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            <Hand className="h-4 w-4 text-emerald-600" />
            <span className="hidden sm:inline">Mode Sentuh</span>
          </button>
        </div>
      </div>

      {/* Question Prompt Bar (Large & readable from 2-3 meters in front of PID) */}
      <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <div className="text-5xl" aria-hidden="true">
            {q.visual}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {q.text}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Berdiri di tengah, lalu <strong>melompat ke KIRI atau KANAN</strong> sampai bar energi
              penuh 100%!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            playSFX('click');
            speakEnglish(q.speak);
          }}
          className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-sky-600 px-5 py-2.5 font-display text-base font-semibold text-white hover:bg-sky-700 active:scale-95"
        >
          <Volume2 className="h-5 w-5" />
          <span>Dengar Bahasa Inggris</span>
        </button>
      </div>

      {/* Main Interactive PID Camera Stage */}
      <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-3xl border-2 border-slate-300 bg-slate-900 shadow-md">
        <video ref={videoRef} autoPlay playsInline muted className="hidden" />
        <canvas
          ref={displayCanvasRef}
          className={`h-full w-full object-cover ${camStatus === 'active' ? 'block' : 'hidden'}`}
        />

        {/* Manual / No-Camera Clean Backdrop */}
        {camStatus === 'manual' && (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 text-center text-slate-300">
            <CameraOff className="h-10 w-10 text-slate-400" />
            <p className="mt-2 font-display text-lg font-semibold text-white">
              Mode Sentuh Kiri / Kanan Aktif
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Sentuh sisi Kiri atau Kanan layar PID (atau tekan tombol panah ← / →)
            </p>
          </div>
        )}

        {/* Left & Right Jump Zones Overlay */}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-12">
          {/* ZONA KIRI (5/12 columns ~42%) */}
          <button
            type="button"
            onClick={() => handleManualPick('left')}
            className={`pointer-events-auto col-span-5 flex h-full cursor-pointer flex-col justify-between border-r-2 border-dashed border-white/60 p-4 text-left transition-colors sm:p-6 ${
              zoneFeedback?.side === 'left' && zoneFeedback.result === 'correct'
                ? 'bg-emerald-600/75'
                : zoneFeedback?.side === 'left' && zoneFeedback.result === 'wrong'
                  ? 'bg-rose-600/75'
                  : leftEnergyUI > 15
                    ? 'bg-sky-500/45'
                    : 'bg-sky-900/30 hover:bg-sky-800/35'
            }`}
          >
            <div className="rounded-2xl bg-white/95 p-4 text-slate-900 shadow-lg backdrop-blur-xs sm:p-5">
              <div className="text-xs font-bold tracking-wide text-sky-700">
                ← LONCAT KE KIRI
              </div>
              <div className="mt-1.5 flex items-center gap-3 font-display text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
                <span className="text-3xl sm:text-4xl" aria-hidden="true">
                  {currentRound.left.icon}
                </span>
                <span>{currentRound.left.label}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950/75 p-3 text-white backdrop-blur-xs">
              <div className="flex items-center justify-between text-sm font-semibold tabular-nums">
                <span>Energi Kiri</span>
                <span>{leftEnergyUI}%</span>
              </div>
              <div className="mt-1.5 h-4 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-75"
                  style={{ width: `${leftEnergyUI}%` }}
                />
              </div>
            </div>
          </button>

          {/* ZONA TENGAH (2/12 columns ~16% safe standing column) */}
          <div className="col-span-2 flex flex-col items-center justify-end pb-4">
            <div className="rounded-xl bg-slate-950/65 px-3 py-1.5 text-center text-xs font-semibold text-white/90">
              Posisi Tengah
            </div>
          </div>

          {/* ZONA KANAN (5/12 columns ~42%) */}
          <button
            type="button"
            onClick={() => handleManualPick('right')}
            className={`pointer-events-auto col-span-5 flex h-full cursor-pointer flex-col justify-between border-l-2 border-dashed border-white/60 p-4 text-left transition-colors sm:p-6 ${
              zoneFeedback?.side === 'right' && zoneFeedback.result === 'correct'
                ? 'bg-emerald-600/75'
                : zoneFeedback?.side === 'right' && zoneFeedback.result === 'wrong'
                  ? 'bg-rose-600/75'
                  : rightEnergyUI > 15
                    ? 'bg-rose-500/45'
                    : 'bg-rose-900/30 hover:bg-rose-800/35'
            }`}
          >
            <div className="rounded-2xl bg-white/95 p-4 text-slate-900 shadow-lg backdrop-blur-xs sm:p-5">
              <div className="text-right text-xs font-bold tracking-wide text-rose-700">
                LONCAT KE KANAN →
              </div>
              <div className="mt-1.5 flex items-center justify-end gap-3 text-right font-display text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
                <span>{currentRound.right.label}</span>
                <span className="text-3xl sm:text-4xl" aria-hidden="true">
                  {currentRound.right.icon}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950/75 p-3 text-white backdrop-blur-xs">
              <div className="flex items-center justify-between text-sm font-semibold tabular-nums">
                <span>Energi Kanan</span>
                <span>{rightEnergyUI}%</span>
              </div>
              <div className="mt-1.5 h-4 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-400 to-amber-400 transition-all duration-75"
                  style={{ width: `${rightEnergyUI}%` }}
                />
              </div>
            </div>
          </button>
        </div>

        {/* Center Countdown / Celebration Banner */}
        {centerBanner && camStatus !== 'error' && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
            <div className="rounded-2xl border-2 border-white/80 bg-slate-950/85 px-7 py-4 text-center font-display text-2xl font-bold text-amber-300 shadow-xl sm:text-3xl">
              {centerBanner}
            </div>
          </div>
        )}

        {/* Camera Permission Requesting / Error Modal */}
        {camStatus === 'requesting' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/85 p-6 text-center text-white">
            <Camera className="h-12 w-12 text-sky-400" />
            <h3 className="mt-3 font-display text-2xl font-bold">
              Meminta Izin Kamera PID...
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              Silakan klik <strong>Izinkan / Allow</strong> pada pop-up browser agar sensor gerak
              loncat bisa langsung aktif.
            </p>
          </div>
        )}

        {camStatus === 'error' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/92 p-6 text-center text-white">
            <CameraOff className="h-12 w-12 text-amber-400" />
            <h3 className="mt-3 font-display text-2xl font-bold">Kamera Belum Aktif</h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">{camErrorMsg}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startCamera}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 font-display text-base font-semibold text-white hover:bg-sky-700"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Coba Aktifkan Kamera</span>
              </button>
              <button
                type="button"
                onClick={() => setCamStatus('manual')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 font-display text-base font-semibold text-white hover:bg-emerald-700"
              >
                <Hand className="h-4 w-4" />
                <span>Main Tanpa Kamera (Sentuh Kiri/Kanan)</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Classroom Calibration & Control Deck */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm shadow-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <label htmlFor="pid-sens" className="font-semibold text-slate-800 whitespace-nowrap">
              Sensitivitas Gerak: <span className="text-sky-700">{SENS_LABELS[sensitivity]}</span>
            </label>
            <input
              id="pid-sens"
              type="range"
              min={1}
              max={5}
              value={sensitivity}
              onChange={(e) => setSensitivity(Number(e.target.value))}
              className="h-2 w-28 cursor-pointer accent-sky-600"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowMotionTrail((v) => !v)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            {showMotionTrail ? (
              <Eye className="h-4 w-4 text-sky-600" />
            ) : (
              <EyeOff className="h-4 w-4 text-slate-400" />
            )}
            <span>Jejak Gerak: {showMotionTrail ? 'Aktif' : 'Mati'}</span>
          </button>
        </div>

        {/* Real-time Motion Signal Bars for Teacher Calibration */}
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 tabular-nums">
          <div className="flex items-center gap-2">
            <span>Gerak Kiri</span>
            <div className="h-2.5 w-16 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-sky-500 transition-all duration-75"
                style={{ width: `${leftMotionMeter}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>Gerak Kanan</span>
            <div className="h-2.5 w-16 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-rose-500 transition-all duration-75"
                style={{ width: `${rightMotionMeter}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Banner */}
      {bottomBanner && (
        <div
          className={`mt-4 flex items-center gap-3 rounded-2xl border p-4 font-semibold ${
            bottomBanner.kind === 'success'
              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
              : 'border-rose-300 bg-rose-50 text-rose-900'
          }`}
        >
          {bottomBanner.kind === 'success' ? (
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
          ) : (
            <XCircle className="h-6 w-6 shrink-0 text-rose-600" />
          )}
          <span>{bottomBanner.text}</span>
        </div>
      )}
    </section>
  );
}
