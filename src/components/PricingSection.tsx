import {Check} from 'lucide-react';
import {PACKAGE_TIERS, type PackageTier} from '../data/sinyalDesaData';

interface PricingSectionProps {
  selectedPackageId: PackageTier['id'];
  onSelectPackage: (packageId: PackageTier['id']) => void;
}

export function PricingSection({selectedPackageId, onSelectPackage}: PricingSectionProps) {
  return (
    <section id="paket" className="bg-white py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#15803D] mb-2">Pilihan Paket Hemat</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Harga Jelas Tiap Bulan, Pilih Sesuai Kebutuhan HP di Rumah
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Semua paket sudah bebas dipakai tanpa beli kuota tambahan lagi. Pilih paket yang paling
            pas untuk keluarga atau usaha Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGE_TIERS.map((tier) => {
            const isSelected = selectedPackageId === tier.id;
            return (
              <article
                key={tier.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  tier.featured
                    ? 'bg-sky-50/50 border-2 border-[#0B4F6C]'
                    : isSelected
                      ? 'bg-white border-2 border-[#C2410C]'
                      : 'bg-white border border-slate-200'
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-[#0B4F6C] mb-2">
                    {tier.featuredLabel ? (
                      <>
                        <span>{tier.featuredLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{tier.deviceSummary}</span>
                      </>
                    ) : (
                      tier.deviceSummary
                    )}
                  </p>

                  <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">
                    {tier.name}
                  </h3>

                  <div className="flex items-baseline gap-2 pb-5 mb-5 border-b border-slate-200">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tabular-nums">
                      {tier.priceDisplay}
                    </span>
                    <span className="text-base text-slate-600">/ {tier.pricePerMonthLabel}</span>
                  </div>

                  <p className="text-base text-slate-800 leading-relaxed mb-6">
                    {tier.everydayDescription}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {tier.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-base text-slate-700">
                        <Check
                          className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(tier.id)}
                  className="w-full min-h-[52px] px-5 py-3.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold text-base transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Pesan Internetmu Sekarang!
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
