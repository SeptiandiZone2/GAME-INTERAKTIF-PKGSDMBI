import { Award, Camera, Lock, Play, RotateCcw, Star, Unlock } from 'lucide-react';
import { ASSETS, CHAPTERS } from '../data/curriculum';
import { StoryImage } from './StoryImage';

interface AdventureMapProps {
  playerName: string;
  unlockedLevel: number;
  levelStars: number[];
  totalCoins: number;
  teacherMode: boolean;
  onSelectChapter: (idx: number) => void;
  onLaunchCameraChapter: (idx: number) => void;
  onToggleTeacherMode: () => void;
  onResetProgress: () => void;
  onOpenCertificate: () => void;
}

export function AdventureMap({
  playerName,
  unlockedLevel,
  levelStars,
  totalCoins,
  teacherMode,
  onSelectChapter,
  onLaunchCameraChapter,
  onToggleTeacherMode,
  onResetProgress,
  onOpenCertificate,
}: AdventureMapProps) {
  const totalStars = levelStars.reduce((a, b) => a + b, 0);
  const completedCount = levelStars.filter((s) => s > 0).length;
  const allDone = completedCount === CHAPTERS.length;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Panorama Archipelago Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-sky-900 shadow-sm">
        <StoryImage
          src={ASSETS.mapBanner}
          alt="Peta kepulauan petualangan Bahasa Inggris Miko"
          className="h-52 w-full object-cover sm:h-60"
          fallbackIcon="🗺️"
          fallbackLabel="Peta Pulau Bahasa Inggris"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 text-white sm:flex-row sm:items-end sm:p-8">
          <div>
            <p className="text-sm font-medium text-amber-200">
              Petualang: {playerName} · {completedCount}/{CHAPTERS.length} Pulau Selesai
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Peta 6 Pulau Bahasa Inggris
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {allDone && (
              <button
                type="button"
                onClick={onOpenCertificate}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-5 py-2.5 font-display text-base font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <Award className="h-5 w-5" />
                <span>Lihat Sertifikat Juara</span>
              </button>
            )}
            <button
              type="button"
              onClick={onToggleTeacherMode}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                teacherMode
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                  : 'bg-white/95 text-slate-900 hover:bg-white'
              }`}
            >
              {teacherMode ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
              <span>{teacherMode ? 'Mode Guru: Semua Terbuka' : 'Mode Guru: Buka Semua'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Summary Row (Clean unboxed metadata) */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 text-sm text-slate-600">
        <div className="flex flex-wrap items-center gap-3 tabular-nums">
          <span>
            Total Bintang: <strong className="text-slate-900">{totalStars} / 18</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Koin Terkumpul: <strong className="text-slate-900">{totalCoins}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>Urutan Materi: Greetings → Introduce Myself → Family → Body → Hobby → Pets</span>
        </div>

        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-medium text-slate-500 transition-colors hover:text-rose-600"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Ulang Progres</span>
        </button>
      </div>

      {/* 6 Sequential Chapters Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CHAPTERS.map((chapter, idx) => {
          const isUnlocked = teacherMode || idx <= unlockedLevel;
          const stars = levelStars[idx] || 0;
          const isCompleted = stars > 0;

          return (
            <article
              key={chapter.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 transition-all ${
                isUnlocked
                  ? isCompleted
                    ? 'border-emerald-300 bg-white shadow-sm hover:-translate-y-0.5 hover:shadow-md'
                    : 'border-slate-200 bg-white shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'
                  : 'border-slate-200 bg-slate-100/80 opacity-75'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-slate-500 tabular-nums">
                    Chapter {idx + 1} · {chapter.questions.length} Soal
                  </div>
                  <div className="flex items-center gap-0.5" aria-label={`${stars} dari 3 bintang`}>
                    {[0, 1, 2].map((s) => (
                      <Star
                        key={s}
                        className={`h-5 w-5 ${
                          s < stars
                            ? 'fill-amber-400 text-amber-500'
                            : 'fill-slate-100 text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl ${
                      isUnlocked ? chapter.softBg : 'bg-slate-200'
                    }`}
                  >
                    {isUnlocked ? chapter.icon : <Lock className="h-7 w-7 text-slate-400" />}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-xl font-bold text-slate-900">
                      {chapter.title}
                    </h2>
                    <p className="text-sm font-semibold text-slate-600">{chapter.enTitle}</p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {chapter.story}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2.5 pt-2">
                {isUnlocked ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectChapter(idx)}
                      className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-4 py-2.5 font-display text-base font-semibold text-white transition-colors hover:bg-emerald-700 active:scale-[0.98]"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>{isCompleted ? 'Main Lagi' : 'Buka Pulau'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onLaunchCameraChapter(idx)}
                      title="Langsung main Mode Kamera Loncat PID"
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-sm font-semibold text-sky-800 transition-colors hover:bg-sky-100 active:scale-[0.98]"
                    >
                      <Camera className="h-4 w-4 text-sky-600" />
                      <span>Loncat</span>
                    </button>
                  </>
                ) : (
                  <div className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-slate-200/80 px-4 text-sm font-semibold text-slate-500">
                    <Lock className="h-4 w-4" />
                    <span>Selesaikan Chapter {idx} dulu</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
