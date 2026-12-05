import {RadioTower, ShieldCheck, Wallet, Wrench} from 'lucide-react';
import {ADVANTAGES, type AdvantageItem} from '../data/sinyalDesaData';

function renderAdvantageIcon(iconName: AdvantageItem['iconName']) {
  const iconClass = 'w-6 h-6 text-[#0B4F6C]';
  switch (iconName) {
    case 'wallet':
      return <Wallet className={iconClass} aria-hidden="true" />;
    case 'signal':
      return <RadioTower className={iconClass} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

export function AdvantagesSection() {
  return (
    <section id="keunggulan" className="bg-slate-50 py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#15803D] mb-2">Kenapa Harus Pilih Kami</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Dibuat Khusus untuk Kenyamanan Warga Desa
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Tidak perlu pusing memikirkan istilah yang sulit. Kami pastikan internet di rumah Anda
            terjangkau, sinyalnya kuat, dan beres dipasang oleh petugas kami.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVANTAGES.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center mb-5 shrink-0">
                {renderAdvantageIcon(item.iconName)}
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 mb-2.5">
                {item.title}
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
