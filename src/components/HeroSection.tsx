import {useState} from 'react';
import {Wifi} from 'lucide-react';
import {HERO_IMAGE_PATH} from '../data/sinyalDesaData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({onBookClick}: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="atas" className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm sm:text-base font-semibold text-[#15803D] mb-3">
              Internet Rumah untuk Desa &amp; Daerah Pelosok Indonesia
            </p>

            <h1 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold text-slate-900 leading-[1.15] tracking-tight mb-5">
              Internet Murah &amp; Lancar, Kini Masuk Sampai Pelosok
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-7 max-w-[58ch]">
              Tidak perlu lagi jalan mencari sinyal atau boros membeli kuota HP yang cepat habis.
              Kini rumah Anda bisa punya internet yang lancar untuk sekeluarga, bahkan di desa yang
              belum terjangkau kabel internet biasa.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-7">
              <button
                type="button"
                onClick={onBookClick}
                className="min-h-[54px] px-7 py-3.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold text-base sm:text-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                Pesan Internetmu Sekarang!
              </button>
              <a
                href="#paket"
                className="min-h-[48px] px-4 py-3 inline-flex items-center justify-center text-base font-semibold text-[#0B4F6C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Lihat 3 Pilihan Paket Hemat
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-600 pt-4 border-t border-slate-200">
              <span>Tanpa beli kuota lagi</span>
              <span aria-hidden="true">·</span>
              <span>Petugas datang pasang ke rumah</span>
              <span aria-hidden="true">·</span>
              <span>Harga tetap tiap bulan</span>
            </div>
          </div>

          {/* Right Column: Hand-Drawn Village Family Illustration */}
          <div className="lg:col-span-6 flex items-stretch">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Ilustrasi keluarga desa Indonesia tersenyum bersama di teras rumah saat melakukan panggilan video dengan lancar menggunakan SinyalDesa"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
                />
              ) : (
                <div className="w-full min-h-[300px] lg:h-full bg-gradient-to-br from-sky-50 via-emerald-50 to-amber-50 p-8 flex flex-col items-center justify-center text-center">
                  <Wifi className="w-12 h-12 text-[#0B4F6C] mb-3" aria-hidden="true" />
                  <p className="font-display font-bold text-lg text-slate-900">
                    Keluarga Desa Tersenyum Lancar Berinternet
                  </p>
                  <p className="text-sm text-slate-600 mt-1 max-w-sm">
                    WhatsApp, panggilan video keluarga, dan belajar anak kini lancar dari teras rumah.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
