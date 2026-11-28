import { FormEvent, useState } from 'react';
import { ArrowRight, Camera, Volume2, Compass, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/curriculum';
import { StoryImage } from './StoryImage';

interface WelcomeScreenProps {
  initialName: string;
  onStart: (playerName: string) => void;
  onQuickCamera: (playerName: string) => void;
}

export function WelcomeScreen({ initialName, onStart, onQuickCamera }: WelcomeScreenProps) {
  const [name, setName] = useState(initialName === 'Petualang' ? '' : initialName);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onStart(name.trim() || 'Petualang');
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* 2-Column Hero Split with items-stretch */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-7 lg:p-10">
          <div>
            <p className="text-sm font-semibold text-emerald-700">
              Bahasa Inggris SD Kelas 3 · Edisi Papan Interaktif Digital (PID)
            </p>
            <h1
              className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Ayo Berpetualang Bersama Miko di 6 Pulau Bahasa Inggris!
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Belajar <strong>Greetings</strong>, <strong>Introduce Myself</strong>,{' '}
              <strong>My Family</strong>, <strong>My Body</strong>, <strong>My Hobby</strong>, dan{' '}
              <strong>My Pets</strong> secara berurutan. Bisa dimainkan dengan menyentuh layar PID
              atau melompat kiri dan kanan di depan kamera!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="player-name"
                className="block text-sm font-semibold text-slate-800"
              >
                Nama Siswa atau Kelompok Kelas
              </label>
              <input
                id="player-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Kelas 3A atau Rina"
                maxLength={24}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-5 py-3.5 text-lg font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-emerald-600 px-7 py-3.5 font-display text-lg font-semibold text-white shadow-sm transition-transform hover:bg-emerald-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                <span>Mulai Petualangan</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onQuickCamera(name.trim() || 'Petualang')}
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl border border-slate-300 bg-white px-6 py-3.5 font-display text-lg font-semibold text-slate-800 transition-colors hover:border-sky-500 hover:bg-sky-50 hover:text-sky-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
              >
                <Camera className="h-5 w-5 text-sky-600" />
                <span>Coba Kamera Loncat PID</span>
              </button>
            </div>
          </form>
        </div>

        {/* Mascot Illustration Column */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-sky-50 shadow-sm lg:col-span-5">
          <StoryImage
            src={ASSETS.mikoHero}
            alt="Miko si Kucing Penjelajah memakai tas ransel petualangan"
            className="h-full min-h-[320px] w-full object-cover"
            fallbackIcon="🐱"
            fallbackLabel="Miko si Penjelajah"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-6 text-white">
            <p className="font-display text-xl font-semibold">Halo, aku Miko!</p>
            <p className="mt-1 text-sm text-slate-100">
              Kumpulkan 18 bintang dari 6 pulau untuk meraih Sertifikat Juara.
            </p>
          </div>
        </div>
      </div>

      {/* 4-Column Feature Strip Below Hero */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2.5 text-emerald-700">
            <Compass className="h-5 w-5 shrink-0" />
            <h2 className="font-display text-lg font-semibold text-slate-900">6 Pulau Berurutan</h2>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Greetings, Introduce Myself, Family, Body, Hobby, hingga My Pets.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2.5 text-amber-600">
            <Sparkles className="h-5 w-5 shrink-0" />
            <h2 className="font-display text-lg font-semibold text-slate-900 tabular-nums">
              48 Soal Interaktif
            </h2>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            8 soal tiap chapter: pilihan ganda, tebak suara, dan susun kalimat.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2.5 text-sky-600">
            <Camera className="h-5 w-5 shrink-0" />
            <h2 className="font-display text-lg font-semibold text-slate-900">Kamera Loncat PID</h2>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Anak berdiri di depan PID lalu melompat ke kiri atau kanan untuk memilih.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2.5 text-rose-600">
            <Volume2 className="h-5 w-5 shrink-0" />
            <h2 className="font-display text-lg font-semibold text-slate-900">Suara Bahasa Inggris</h2>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Pelafalan Bahasa Inggris jelas dan ramah untuk ditirukan bersama di kelas.
          </p>
        </div>
      </div>
    </section>
  );
}
