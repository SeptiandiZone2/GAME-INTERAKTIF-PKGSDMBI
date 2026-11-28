import { useEffect } from 'react';
import { ArrowRight, Award, Camera, Hand, Map, RotateCcw, Star } from 'lucide-react';
import { Chapter } from '../data/curriculum';
import { playSFX } from '../utils/audio';

interface LevelCompleteProps {
  playerName: string;
  chapter: Chapter;
  starsEarned: number;
  playedMode: 'touch' | 'camera';
  hasNextChapter: boolean;
  allChaptersDone: boolean;
  onReplay: () => void;
  onSwitchModeReplay: () => void;
  onNextChapter: () => void;
  onBackToMap: () => void;
  onViewCertificate: () => void;
}

export function LevelComplete({
  playerName,
  chapter,
  starsEarned,
  playedMode,
  hasNextChapter,
  allChaptersDone,
  onReplay,
  onSwitchModeReplay,
  onNextChapter,
  onBackToMap,
  onViewCertificate,
}: LevelCompleteProps) {
  useEffect(() => {
    playSFX('win');
  }, []);

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="animate-gentle-float text-6xl" aria-hidden="true">
          {chapter.icon}
        </div>

        <p className="mt-4 text-sm font-semibold text-emerald-700">
          Chapter {chapter.id + 1} Selesai · {chapter.enTitle}
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Hebat Sekali, {playerName}!
        </h1>

        <div
          className="mt-6 flex items-center justify-center gap-3"
          aria-label={`Kamu mendapatkan ${starsEarned} dari 3 bintang`}
        >
          {[0, 1, 2].map((i) => (
            <Star
              key={i}
              className={`h-14 w-14 transition-transform ${
                i < starsEarned
                  ? 'scale-105 fill-amber-400 text-amber-500'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Kamu berhasil menaklukkan seluruh <strong>{chapter.questions.length} misi</strong> di{' '}
          <strong>{chapter.title}</strong> menggunakan{' '}
          {playedMode === 'camera' ? 'Mode Kamera Loncat PID' : 'Mode Sentuh Layar PID'}!
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {allChaptersDone && !hasNextChapter ? (
            <button
              type="button"
              onClick={onViewCertificate}
              className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-amber-500 px-7 py-3 font-display text-lg font-bold text-slate-950 transition-colors hover:bg-amber-400"
            >
              <Award className="h-5 w-5" />
              <span>Buka Sertifikat Juara</span>
            </button>
          ) : hasNextChapter ? (
            <button
              type="button"
              onClick={onNextChapter}
              className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-emerald-600 px-7 py-3 font-display text-lg font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <span>Lanjut Chapter {chapter.id + 2}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={onSwitchModeReplay}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl bg-sky-600 px-6 py-3 font-display text-base font-semibold text-white transition-colors hover:bg-sky-700"
          >
            {playedMode === 'camera' ? (
              <>
                <Hand className="h-5 w-5" />
                <span>Coba Mode Sentuh</span>
              </>
            ) : (
              <>
                <Camera className="h-5 w-5" />
                <span>Coba Mode Kamera Loncat</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi</span>
          </button>

          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Map className="h-4 w-4" />
            <span>Peta Pulau</span>
          </button>
        </div>
      </div>
    </section>
  );
}
