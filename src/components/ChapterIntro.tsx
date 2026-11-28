import { ArrowLeft, Camera, Hand, Volume2 } from 'lucide-react';
import { Chapter } from '../data/curriculum';
import { playSFX, speakEnglish } from '../utils/audio';
import { StoryImage } from './StoryImage';

interface ChapterIntroProps {
  chapter: Chapter;
  onBack: () => void;
  onStartTouch: () => void;
  onStartCamera: () => void;
}

export function ChapterIntro({
  chapter,
  onBack,
  onStartTouch,
  onStartCamera,
}: ChapterIntroProps) {
  const handleSpeak = (phrase: string) => {
    playSFX('click');
    speakEnglish(phrase);
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Peta Pulau</span>
        </button>
      </div>

      {/* Chapter Banner & Story */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="relative h-48 w-full sm:h-56">
          <StoryImage
            src={chapter.bannerImage}
            alt={`Ilustrasi ${chapter.title}`}
            className="h-full w-full object-cover"
            fallbackIcon={chapter.icon}
            fallbackLabel={chapter.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <p className="text-sm font-medium text-amber-200">
              Chapter {chapter.id + 1} · {chapter.enTitle} · {chapter.questions.length} Misi
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">
              {chapter.icon} {chapter.title}
            </h1>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <p className="max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            {chapter.story}
          </p>

          {/* Interactive Vocabulary Soundboard */}
          <div className="mt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Bekal Kosakata — Klik untuk Mendengar & Menirukan
              </h2>
              <span className="text-sm text-slate-500">
                Ajak seluruh kelas mengucapkannya dengan suara lantang
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {chapter.vocab.map((item) => (
                <button
                  key={item.en}
                  type="button"
                  onClick={() => handleSpeak(item.en)}
                  className="group flex min-h-[72px] cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-all hover:border-sky-400 hover:bg-sky-50 active:scale-[0.98]"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display text-base font-bold text-slate-900">
                      {item.en}
                    </div>
                    <div className="truncate text-xs font-medium text-slate-600">{item.id}</div>
                  </div>
                  <Volume2 className="h-4 w-4 shrink-0 text-sky-600 transition-transform group-hover:scale-110" />
                </button>
              ))}
            </div>
          </div>

          {/* Two Play Modes Selector */}
          <div className="mt-8 border-t border-slate-200 pt-7">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Pilih Cara Bermain di PID
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={onStartTouch}
                className="flex min-h-[96px] cursor-pointer items-center gap-4 rounded-2xl bg-emerald-600 p-5 text-left text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-[0.99]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Hand className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold">
                    Mode Sentuh Layar PID ({chapter.questions.length} Soal)
                  </div>
                  <p className="mt-1 text-sm text-emerald-50">
                    Pilihan ganda bergambar, tebak suara Bahasa Inggris, dan susun kata.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={onStartCamera}
                className="flex min-h-[96px] cursor-pointer items-center gap-4 rounded-2xl bg-sky-600 p-5 text-left text-white shadow-sm transition-all hover:bg-sky-700 active:scale-[0.99]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Camera className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold">
                    Mode Kamera Loncat PID (2 Pilihan)
                  </div>
                  <p className="mt-1 text-sm text-sky-50">
                    Anak berdiri di depan kamera PID, lalu melompat ke KIRI atau KANAN untuk
                    menjawab!
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
