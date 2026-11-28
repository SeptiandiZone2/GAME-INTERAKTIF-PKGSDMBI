import { useEffect, useState } from 'react';
import { AdventureMap } from './components/AdventureMap';
import { CameraJumpQuiz } from './components/CameraJumpQuiz';
import { CertificateScreen } from './components/CertificateScreen';
import { ChapterIntro } from './components/ChapterIntro';
import { LevelComplete } from './components/LevelComplete';
import { TouchQuiz } from './components/TouchQuiz';
import { WelcomeScreen } from './components/WelcomeScreen';
import { CHAPTERS } from './data/curriculum';
import { playSFX } from './utils/audio';

type ScreenState =
  | 'welcome'
  | 'map'
  | 'intro'
  | 'touch_quiz'
  | 'camera_quiz'
  | 'complete'
  | 'certificate';

const STORAGE_KEY = 'miko_english_adventure_v1';

interface SavedProgress {
  playerName: string;
  unlockedLevel: number;
  levelStars: number[];
  totalCoins: number;
  teacherMode: boolean;
}

function loadSavedProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedProgress>;
      return {
        playerName: typeof parsed.playerName === 'string' && parsed.playerName ? parsed.playerName : 'Petualang',
        unlockedLevel: typeof parsed.unlockedLevel === 'number' ? parsed.unlockedLevel : 0,
        levelStars:
          Array.isArray(parsed.levelStars) && parsed.levelStars.length === CHAPTERS.length
            ? parsed.levelStars
            : Array(CHAPTERS.length).fill(0),
        totalCoins: typeof parsed.totalCoins === 'number' ? parsed.totalCoins : 0,
        teacherMode: Boolean(parsed.teacherMode),
      };
    }
  } catch {
    // Ignore storage read issues
  }
  return {
    playerName: 'Petualang',
    unlockedLevel: 0,
    levelStars: Array(CHAPTERS.length).fill(0),
    totalCoins: 0,
    teacherMode: false,
  };
}

export default function App() {
  const initial = loadSavedProgress();

  const [screen, setScreen] = useState<ScreenState>('welcome');
  const [playerName, setPlayerName] = useState<string>(initial.playerName);
  const [unlockedLevel, setUnlockedLevel] = useState<number>(initial.unlockedLevel);
  const [levelStars, setLevelStars] = useState<number[]>(initial.levelStars);
  const [totalCoins, setTotalCoins] = useState<number>(initial.totalCoins);
  const [teacherMode, setTeacherMode] = useState<boolean>(initial.teacherMode);

  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [lastPlayedMode, setLastPlayedMode] = useState<'touch' | 'camera'>('touch');
  const [lastStarsEarned, setLastStarsEarned] = useState<number>(3);
  const [quizSessionKey, setQuizSessionKey] = useState<number>(0);

  useEffect(() => {
    try {
      const data: SavedProgress = {
        playerName,
        unlockedLevel,
        levelStars,
        totalCoins,
        teacherMode,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage write issues
    }
  }, [playerName, unlockedLevel, levelStars, totalCoins, teacherMode]);

  const totalStars = levelStars.reduce((a, b) => a + b, 0);
  const activeChapter = CHAPTERS[activeChapterIdx] ?? CHAPTERS[0];
  const allChaptersDone = levelStars.every((s) => s > 0);

  const handleStartFromWelcome = (name: string) => {
    setPlayerName(name);
    playSFX('correct');
    setScreen('map');
  };

  const handleQuickCameraFromWelcome = (name: string) => {
    setPlayerName(name);
    setActiveChapterIdx(0);
    setLastPlayedMode('camera');
    setQuizSessionKey((k) => k + 1);
    playSFX('click');
    setScreen('camera_quiz');
  };

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    playSFX('click');
    setScreen('intro');
  };

  const handleLaunchCameraChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    setLastPlayedMode('camera');
    setQuizSessionKey((k) => k + 1);
    playSFX('click');
    setScreen('camera_quiz');
  };

  const handleStartTouchQuiz = () => {
    setLastPlayedMode('touch');
    setQuizSessionKey((k) => k + 1);
    playSFX('click');
    setScreen('touch_quiz');
  };

  const handleStartCameraQuiz = () => {
    setLastPlayedMode('camera');
    setQuizSessionKey((k) => k + 1);
    playSFX('click');
    setScreen('camera_quiz');
  };

  const handleChapterComplete = (mistakes: number) => {
    let stars = 3;
    if (mistakes >= 1 && mistakes <= 3) stars = 2;
    else if (mistakes > 3) stars = 1;

    setLastStarsEarned(stars);
    setLevelStars((prev) => {
      const next = [...prev];
      if (stars > next[activeChapterIdx]) {
        next[activeChapterIdx] = stars;
      }
      return next;
    });

    if (activeChapterIdx >= unlockedLevel && unlockedLevel < CHAPTERS.length - 1) {
      setUnlockedLevel(activeChapterIdx + 1);
    }

    setScreen('complete');
  };

  const handleResetProgress = () => {
    playSFX('click');
    setUnlockedLevel(0);
    setLevelStars(Array(CHAPTERS.length).fill(0));
    setTotalCoins(0);
    setTeacherMode(false);
    setActiveChapterIdx(0);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F9FC] text-slate-900">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setScreen('welcome')}
            className="shrink-0 cursor-pointer whitespace-nowrap font-display text-xl font-bold tracking-tight text-slate-900 hover:text-emerald-700"
          >
            Miko&apos;s English Adventure
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <button
              type="button"
              onClick={() => setScreen('welcome')}
              className={`shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-slate-950 ${
                screen === 'welcome' ? 'text-emerald-700 underline underline-offset-8' : ''
              }`}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => setScreen('map')}
              className={`shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-slate-950 ${
                screen === 'map' || screen === 'intro'
                  ? 'text-emerald-700 underline underline-offset-8'
                  : ''
              }`}
            >
              Peta Pulau
            </button>
            <button
              type="button"
              onClick={() => handleLaunchCameraChapter(activeChapterIdx)}
              className={`shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-slate-950 ${
                screen === 'camera_quiz' ? 'text-sky-700 underline underline-offset-8' : ''
              }`}
            >
              Kamera PID
            </button>
            <button
              type="button"
              onClick={() => setScreen('certificate')}
              className={`shrink-0 cursor-pointer whitespace-nowrap transition-colors hover:text-slate-950 ${
                screen === 'certificate' ? 'text-amber-700 underline underline-offset-8' : ''
              }`}
            >
              Sertifikat
            </button>
          </nav>

          {/* Zone 3: Compact Score Summary / Primary Action */}
          <div className="flex shrink-0 items-center gap-4">
            <div className="hidden items-center gap-2 text-sm font-semibold text-slate-700 tabular-nums sm:flex">
              <span>{totalStars} Bintang</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span>{totalCoins} Koin</span>
            </div>

            <button
              type="button"
              onClick={() => setScreen('map')}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-emerald-600 px-4 py-2 font-display text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Peta Misi
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {screen === 'welcome' && (
          <WelcomeScreen
            initialName={playerName}
            onStart={handleStartFromWelcome}
            onQuickCamera={handleQuickCameraFromWelcome}
          />
        )}

        {screen === 'map' && (
          <AdventureMap
            playerName={playerName}
            unlockedLevel={unlockedLevel}
            levelStars={levelStars}
            totalCoins={totalCoins}
            teacherMode={teacherMode}
            onSelectChapter={handleSelectChapter}
            onLaunchCameraChapter={handleLaunchCameraChapter}
            onToggleTeacherMode={() => {
              playSFX('click');
              setTeacherMode((v) => !v);
            }}
            onResetProgress={handleResetProgress}
            onOpenCertificate={() => setScreen('certificate')}
          />
        )}

        {screen === 'intro' && (
          <ChapterIntro
            chapter={activeChapter}
            onBack={() => setScreen('map')}
            onStartTouch={handleStartTouchQuiz}
            onStartCamera={handleStartCameraQuiz}
          />
        )}

        {screen === 'touch_quiz' && (
          <TouchQuiz
            key={`touch-${activeChapter.id}-${quizSessionKey}`}
            chapter={activeChapter}
            onExit={() => setScreen('map')}
            onSwitchToCamera={handleStartCameraQuiz}
            onEarnCoins={(amount) => setTotalCoins((c) => c + amount)}
            onComplete={handleChapterComplete}
          />
        )}

        {screen === 'camera_quiz' && (
          <CameraJumpQuiz
            key={`camera-${activeChapter.id}-${quizSessionKey}`}
            chapter={activeChapter}
            onExit={() => setScreen('map')}
            onSwitchToTouch={handleStartTouchQuiz}
            onEarnCoins={(amount) => setTotalCoins((c) => c + amount)}
            onComplete={handleChapterComplete}
          />
        )}

        {screen === 'complete' && (
          <LevelComplete
            playerName={playerName}
            chapter={activeChapter}
            starsEarned={lastStarsEarned}
            playedMode={lastPlayedMode}
            hasNextChapter={activeChapterIdx < CHAPTERS.length - 1}
            allChaptersDone={allChaptersDone}
            onReplay={() => {
              if (lastPlayedMode === 'camera') handleStartCameraQuiz();
              else handleStartTouchQuiz();
            }}
            onSwitchModeReplay={() => {
              if (lastPlayedMode === 'camera') handleStartTouchQuiz();
              else handleStartCameraQuiz();
            }}
            onNextChapter={() => {
              const nextIdx = Math.min(CHAPTERS.length - 1, activeChapterIdx + 1);
              setActiveChapterIdx(nextIdx);
              setScreen('intro');
            }}
            onBackToMap={() => setScreen('map')}
            onViewCertificate={() => setScreen('certificate')}
          />
        )}

        {screen === 'certificate' && (
          <CertificateScreen
            playerName={playerName}
            levelStars={levelStars}
            totalCoins={totalCoins}
            onBackToMap={() => setScreen('map')}
          />
        )}
      </main>
    </div>
  );
}
