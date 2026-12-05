import {MessageCircle} from 'lucide-react';
import {WHATSAPP_ADMIN_NUMBER, WHATSAPP_DISPLAY_NUMBER} from '../data/sinyalDesaData';

interface FooterSectionProps {
  onBookClick: () => void;
}

export function FooterSection({onBookClick}: FooterSectionProps) {
  const helpWhatsAppUrl = `https://wa.me/${WHATSAPP_ADMIN_NUMBER}?text=${encodeURIComponent(
    'Halo SinyalDesa, saya ingin bertanya dulu mengenai pemasangan internet di desa saya.'
  )}`;

  return (
    <footer>
      {/* Final CTA Block */}
      <section className="bg-[#0B4F6C] text-white py-14 sm:py-20">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Saatnya Internet Lancar Hadir di Rumah Anda
          </h2>
          <p className="text-base sm:text-lg text-sky-100 leading-relaxed max-w-2xl mx-auto mb-8">
            Mulai dari Rp 99 ribu per bulan, tidak perlu lagi keluar rumah mencari sinyal atau boros
            kuota mingguan. Daftarkan lokasi Anda sekarang dan petugas kami siap membantu.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="w-full sm:w-auto min-h-[54px] px-8 py-4 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold text-base sm:text-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Pesan Internetmu Sekarang!
            </button>

            <a
              href={helpWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[54px] px-6 py-4 rounded-xl bg-white text-[#0B4F6C] hover:bg-sky-50 font-bold text-base inline-flex items-center justify-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>Tanya Dulu via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <div className="bg-slate-900 text-slate-300 py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-extrabold text-white mb-1">SinyalDesa</p>
            <p className="text-sm text-slate-400">
              Layanan internet rumah murah &amp; mudah untuk desa dan pelosok Indonesia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a href="#keunggulan" className="hover:text-white transition-colors">
              Keunggulan
            </a>
            <a href="#cara-pasang" className="hover:text-white transition-colors">
              Cara Pasang
            </a>
            <a href="#paket" className="hover:text-white transition-colors">
              Paket Hemat
            </a>
            <a href="#tanya-jawab" className="hover:text-white transition-colors">
              Tanya Jawab
            </a>
            <a
              href={helpWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-semibold inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_DISPLAY_NUMBER} (07.00 – 21.00 WIB)</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
