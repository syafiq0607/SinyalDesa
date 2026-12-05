interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({onBookClick}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#atas"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0B4F6C] whitespace-nowrap shrink-0"
        >
          SinyalDesa
        </a>

        {/* Zone 2: 4 Concise Single-Line Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700"
        >
          <a
            href="#keunggulan"
            className="hover:text-[#0B4F6C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Keunggulan
          </a>
          <a
            href="#cara-pasang"
            className="hover:text-[#0B4F6C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Cara Pasang
          </a>
          <a
            href="#paket"
            className="hover:text-[#0B4F6C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Paket
          </a>
          <a
            href="#tanya-jawab"
            className="hover:text-[#0B4F6C] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Tanya Jawab
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="min-h-[44px] px-3.5 sm:px-5 py-2.5 rounded-lg bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pesan Internetmu Sekarang!
          </button>
        </div>
      </div>
    </header>
  );
}
