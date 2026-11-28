import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Heart,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Chapter, ChoiceOption } from '../data/curriculum';
import { playSFX, speakEnglish } from '../utils/audio';

interface TouchQuizProps {
  chapter: Chapter;
  onExit: () => void;
  onSwitchToCamera: () => void;
  onEarnCoins: (amount: number) => void;
  onComplete: (mistakes: number) => void;
}

interface SelectedWord {
  word: string;
  origIdx: number;
}

export function TouchQuiz({
  chapter,
  onExit,
  onSwitchToCamera,
  onEarnCoins,
  onComplete,
}: TouchQuizProps) {
  const [qIdx, setQIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [mistakes, setMistakes] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrongIndexes, setWrongIndexes] = useState<number[]>([]);
  const [selectedWords, setSelectedWords] = useState<SelectedWord[]>([]);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null
  );
  const [shakingIdx, setShakingIdx] = useState<number | null>(null);

  const q = chapter.questions[qIdx];
  const progressPct = Math.round(((qIdx + (solved ? 1 : 0)) / chapter.questions.length) * 100);

  // Auto-speak on Listening questions so students immediately hear the prompt
  useEffect(() => {
    if (q.type === 'listen') {
      const timer = window.setTimeout(() => {
        speakEnglish(q.speak);
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [qIdx, q.type, q.speak]);

  const handleChoiceClick = (opt: ChoiceOption, idx: number) => {
    if (solved || wrongIndexes.includes(idx)) return;

    if (opt.correct) {
      setSolved(true);
      playSFX('correct');
      speakEnglish(q.speak);
      onEarnCoins(10);
      setFeedback({
        kind: 'success',
        text: `Hebat! ${q.explain} (+10 koin)`,
      });
    } else {
      playSFX('wrong');
      setWrongIndexes((prev) => [...prev, idx]);
      setShakingIdx(idx);
      window.setTimeout(() => setShakingIdx(null), 400);
      setMistakes((m) => m + 1);
      setHearts((h) => Math.max(0, h - 1));
      setFeedback({
        kind: 'error',
        text:
          hearts <= 1
            ? 'Miko tetap menyemangatimu! Ayo pilih jawaban lain yang paling tepat.'
            : 'Ups, kurang tepat! Coba pilih jawaban yang lain ya.',
      });
    }
  };

  const handleAddWord = (word: string, origIdx: number) => {
    if (solved) return;
    if (selectedWords.some((item) => item.origIdx === origIdx)) return;
    playSFX('click');
    setSelectedWords((prev) => [...prev, { word, origIdx }]);
  };

  const handleRemoveWord = (posIdx: number) => {
    if (solved) return;
    playSFX('click');
    setSelectedWords((prev) => prev.filter((_, i) => i !== posIdx));
  };

  const handleCheckBuilder = () => {
    if (solved || !q.answer) return;
    const sentence = selectedWords.map((s) => s.word).join(' ');
    if (sentence === q.answer) {
      setSolved(true);
      playSFX('correct');
      speakEnglish(q.answer);
      onEarnCoins(15);
      setFeedback({
        kind: 'success',
        text: `Sempurna! ${q.explain} (+15 koin)`,
      });
    } else {
      playSFX('wrong');
      setMistakes((m) => m + 1);
      setHearts((h) => Math.max(0, h - 1));
      setFeedback({
        kind: 'error',
        text: 'Urutannya belum tepat. Klik kata di kotak jawaban untuk mengubah susunannya.',
      });
    }
  };

  const handleNext = () => {
    playSFX('click');
    if (qIdx + 1 < chapter.questions.length) {
      setQIdx((i) => i + 1);
      setSolved(false);
      setWrongIndexes([]);
      setSelectedWords([]);
      setFeedback(null);
    } else {
      onComplete(mistakes);
    }
  };

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Top Quiz HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Peta</span>
          </button>
          <span className="font-display text-base font-bold text-slate-900">
            {chapter.icon} {chapter.title}
          </span>
        </div>

        <div className="flex flex-1 items-center gap-3 sm:max-w-xs">
          <span className="whitespace-nowrap text-sm font-semibold text-slate-600 tabular-nums">
            Soal {qIdx + 1}/{chapter.questions.length}
          </span>
          <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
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
            onClick={onSwitchToCamera}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-sky-50 px-3 py-1.5 text-sm font-semibold text-sky-800 hover:bg-sky-100"
          >
            <Camera className="h-4 w-4 text-sky-600" />
            <span className="hidden sm:inline">Ganti Mode Kamera</span>
          </button>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-center text-center">
          <span className="text-sm font-semibold text-sky-700">
            {q.type === 'listen'
              ? 'Misi Tebak Suara'
              : q.type === 'builder'
                ? 'Misi Susun Kalimat'
                : 'Misi Pilihan Ganda'}
          </span>

          <div className="mt-3 text-6xl sm:text-7xl" aria-hidden="true">
            {q.visual}
          </div>

          <h2
            className="mt-4 max-w-2xl font-display text-2xl font-bold text-slate-900 sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {q.text}
          </h2>

          <button
            type="button"
            onClick={() => {
              playSFX('click');
              speakEnglish(q.speak);
            }}
            className={`mt-5 inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl px-6 py-2.5 font-display text-base font-semibold transition-all active:scale-[0.98] ${
              q.type === 'listen'
                ? 'bg-sky-600 text-white shadow-sm hover:bg-sky-700'
                : 'border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100'
            }`}
          >
            <Volume2 className="h-5 w-5" />
            <span>
              {q.type === 'listen' ? 'Putar Suara Bahasa Inggris' : 'Dengarkan Pelafalan'}
            </span>
          </button>
        </div>

        {/* Answer Area: Choice or Listen */}
        {(q.type === 'choice' || q.type === 'listen') && q.options && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {q.options.map((opt, idx) => {
              const isWrong = wrongIndexes.includes(idx);
              const isCorrectReveal = solved && opt.correct;
              const isShaking = shakingIdx === idx;

              return (
                <button
                  key={opt.label}
                  type="button"
                  disabled={solved || isWrong}
                  onClick={() => handleChoiceClick(opt, idx)}
                  className={`flex min-h-[76px] cursor-pointer items-center justify-center gap-3.5 rounded-2xl border-2 px-5 py-4 text-left font-display text-xl font-semibold transition-all active:scale-[0.98] disabled:cursor-default ${
                    isShaking ? 'animate-quick-shake' : ''
                  } ${
                    isCorrectReveal
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : isWrong
                        ? 'border-rose-300 bg-rose-50 text-rose-700 opacity-75'
                        : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-sky-400 hover:bg-sky-50/60'
                  }`}
                >
                  <span className="text-3xl" aria-hidden="true">
                    {opt.icon}
                  </span>
                  <span className="flex-1">{opt.label}</span>
                  {isCorrectReveal && <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />}
                  {isWrong && <XCircle className="h-6 w-6 shrink-0 text-rose-500" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Answer Area: Word Builder */}
        {q.type === 'builder' && q.words && (
          <div className="mt-8">
            <div className="min-h-[84px] rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/40 p-4">
              {selectedWords.length === 0 ? (
                <p className="py-3 text-center text-base font-medium text-slate-400">
                  Klik kotak kata di bawah secara berurutan untuk menyusun kalimat...
                </p>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {selectedWords.map((item, idx) => (
                    <button
                      key={`${item.origIdx}-${idx}`}
                      type="button"
                      disabled={solved}
                      onClick={() => handleRemoveWord(idx)}
                      className="min-h-[48px] cursor-pointer rounded-xl border-2 border-amber-400 bg-amber-100 px-5 py-2 font-display text-xl font-bold text-slate-900 shadow-xs transition-transform hover:-translate-y-0.5 active:scale-95 disabled:cursor-default"
                    >
                      {item.word}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {q.words.map((word, idx) => {
                const isUsed = selectedWords.some((s) => s.origIdx === idx);
                return (
                  <button
                    key={`${word}-${idx}`}
                    type="button"
                    disabled={solved || isUsed}
                    onClick={() => handleAddWord(word, idx)}
                    className={`min-h-[52px] cursor-pointer rounded-xl border-2 px-5 py-2.5 font-display text-xl font-bold transition-all active:scale-95 ${
                      isUsed
                        ? 'border-slate-200 bg-slate-100 text-slate-300 opacity-50'
                        : 'border-slate-300 bg-white text-slate-900 shadow-xs hover:border-sky-500 hover:bg-sky-50'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>

            {!solved && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedWords([])}
                  disabled={selectedWords.length === 0}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ulang Susunan</span>
                </button>
                <button
                  type="button"
                  onClick={handleCheckBuilder}
                  disabled={selectedWords.length === 0}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-7 py-2.5 font-display text-lg font-semibold text-white hover:bg-emerald-700 disabled:opacity-40"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Periksa Jawaban</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Dual-Coded Feedback & Next Button */}
        {feedback && (
          <div
            className={`mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border p-5 sm:flex-row ${
              feedback.kind === 'success'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                : 'border-rose-300 bg-rose-50 text-rose-900'
            }`}
          >
            <div className="flex items-center gap-3">
              {feedback.kind === 'success' ? (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="h-6 w-6 shrink-0 text-rose-600" />
              )}
              <p className="text-base font-semibold">{feedback.text}</p>
            </div>

            {solved && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-6 py-2.5 font-display text-lg font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <span>{qIdx + 1 < chapter.questions.length ? 'Soal Berikutnya' : 'Lihat Hasil'}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
