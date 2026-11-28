import { useEffect } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { ASSETS, CHAPTERS } from '../data/curriculum';
import { playSFX } from '../utils/audio';
import { StoryImage } from './StoryImage';

interface CertificateScreenProps {
  playerName: string;
  levelStars: number[];
  totalCoins: number;
  onBackToMap: () => void;
}

export function CertificateScreen({
  playerName,
  levelStars,
  totalCoins,
  onBackToMap,
}: CertificateScreenProps) {
  const totalStars = levelStars.reduce((a, b) => a + b, 0);
  const completedCount = levelStars.filter((s) => s > 0).length;

  useEffect(() => {
    playSFX('win');
  }, []);

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Peta</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-emerald-600 px-5 py-2 font-display text-base font-semibold text-white hover:bg-emerald-700"
        >
          <Printer className="h-4 w-4" />
          <span>Cetak Sertifikat</span>
        </button>
      </div>

      {/* Printable Certificate Frame */}
      <div className="rounded-3xl border-4 border-double border-amber-500 bg-gradient-to-b from-amber-50/70 via-white to-amber-50/50 p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto h-36 w-36 overflow-hidden rounded-full border-4 border-amber-300 bg-amber-50 shadow-sm">
          <StoryImage
            src={ASSETS.championMedal}
            alt="Medali Emas Petualang Miko"
            className="h-full w-full object-cover"
            fallbackIcon="🏆"
          />
        </div>

        <p className="mt-5 text-sm font-semibold tracking-wider text-amber-700">
          MIKO&apos;S ENGLISH ADVENTURE · KELAS 3 SD
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-slate-900 sm:text-5xl">
          Sertifikat Juara
        </h1>

        <p className="mt-4 text-base text-slate-600">Diberikan dengan bangga kepada:</p>
        <p className="mt-2 font-display text-3xl font-bold text-sky-700 underline decoration-amber-400 decoration-4 underline-offset-8 sm:text-4xl">
          {playerName}
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
          Telah menyelesaikan petualangan belajar Bahasa Inggris Kelas 3 SD mencakup{' '}
          <strong>Greetings &amp; Partings</strong>, <strong>Introduce Myself</strong>,{' '}
          <strong>My Family</strong>, <strong>My Body</strong>, <strong>My Hobby</strong>, dan{' '}
          <strong>My Pets</strong>.
        </p>

        <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-4 border-y border-amber-200 py-5 tabular-nums">
          <div>
            <div className="font-display text-2xl font-bold text-slate-900">
              {completedCount}/{CHAPTERS.length}
            </div>
            <div className="text-xs font-medium text-slate-500">Pulau Selesai</div>
          </div>
          <div>
            <div className="font-display text-2xl font-bold text-amber-600">{totalStars} / 18</div>
            <div className="text-xs font-medium text-slate-500">Total Bintang</div>
          </div>
          <div>
            <div className="font-display text-2xl font-bold text-emerald-700">{totalCoins}</div>
            <div className="text-xs font-medium text-slate-500">Total Koin</div>
          </div>
        </div>

        <p className="mt-6 text-sm font-medium text-slate-500">
          Terus semangat berlatih Bahasa Inggris setiap hari bersama Miko!
        </p>
      </div>
    </section>
  );
}
