import {HOW_IT_WORKS_STEPS} from '../data/sinyalDesaData';

export function HowItWorksSection() {
  return (
    <section id="cara-pasang" className="bg-sky-50/70 border-y border-slate-200 py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#0B4F6C] mb-2">Cara Pasangnya Sangat Mudah</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Cukup 3 Langkah, Langsung Bisa Dipakai Sekeluarga
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Anda cukup pesan dari HP sekarang, biar petugas lapangan kami yang mengurus pemasangan
            di rumah Anda sampai menyala.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <article
              key={step.stepNumber}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-xl bg-[#15803D] text-white font-display font-bold text-lg flex items-center justify-center tabular-nums shrink-0">
                  {index + 1}
                </span>
                <span className="text-sm font-bold text-[#15803D]">{step.stepNumber}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                {step.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
