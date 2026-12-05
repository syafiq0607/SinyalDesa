import {type FormEvent, type RefObject, useState} from 'react';
import {AlertCircle, CheckCircle2, MessageCircle, RotateCcw} from 'lucide-react';
import {PACKAGE_TIERS, WHATSAPP_ADMIN_NUMBER, type PackageTier} from '../data/sinyalDesaData';

interface BookingSectionProps {
  selectedPackageId: PackageTier['id'];
  onChangePackageId: (packageId: PackageTier['id']) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  villageAddress?: string;
}

export function BookingSection({
  selectedPackageId,
  onChangePackageId,
  nameInputRef,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [villageAddress, setVillageAddress] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedOrder, setSubmittedOrder] = useState<{
    fullName: string;
    phone: string;
    villageAddress: string;
    packageTier: PackageTier;
  } | null>(null);

  const selectedTier =
    PACKAGE_TIERS.find((tier) => tier.id === selectedPackageId) ?? PACKAGE_TIERS[1];

  function validateForm(): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const trimmedAddress = villageAddress.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Mohon tulis nama lengkap Anda (minimal 2 huruf).';
    }
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone = 'Mohon tulis nomor HP atau WhatsApp yang benar (contoh: 081234567890).';
    }
    if (trimmedAddress.length < 5) {
      nextErrors.villageAddress =
        'Mohon tulis alamat lengkap beserta nama desa dan kecamatan agar petugas mudah mencari lokasi Anda.';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedOrder({
      fullName: fullName.trim(),
      phone: phone.trim(),
      villageAddress: villageAddress.trim(),
      packageTier: selectedTier,
    });
  }

  function buildWhatsAppUrl() {
    if (!submittedOrder) {
      return `https://wa.me/${WHATSAPP_ADMIN_NUMBER}`;
    }
    const message = [
      'Halo SinyalDesa, saya mau pesan pemasangan internet rumah:',
      `Nama: ${submittedOrder.fullName}`,
      `Nomor HP/WA: ${submittedOrder.phone}`,
      `Alamat/Desa: ${submittedOrder.villageAddress}`,
      `Pilihan Paket: ${submittedOrder.packageTier.name} (${submittedOrder.packageTier.priceDisplay}/bulan)`,
      'Mohon bantu cek sinyal di lokasi saya. Terima kasih.',
    ].join('\n');

    return `https://wa.me/${WHATSAPP_ADMIN_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section id="pesan" className="bg-emerald-50/60 border-y border-slate-200 py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Explanation */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#15803D] mb-2">Formulir Pemesanan Singkat</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
              Pesan Sekarang, Belum Perlu Bayar di Awal
            </h2>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
              Cukup tuliskan nama, nomor WhatsApp, dan alamat desa Anda. Tim kami akan mengecek
              sinyal di rumah Anda terlebih dahulu sebelum melakukan pemasangan.
            </p>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 text-base text-slate-700">
              <p className="font-display font-bold text-slate-900">Yang Anda dapatkan setelah kirim:</p>
              <p>1. Petugas kami segera menghubungi WhatsApp Anda.</p>
              <p>2. Jadwal cek sinyal ke rumah ditentukan bersama Anda.</p>
              <p>3. Bayar hanya setelah alat terpasang rapi dan menyala.</p>
            </div>
          </div>

          {/* Right Form or Confirmation Card */}
          <div className="lg:col-span-7">
            {submittedOrder ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border-2 border-[#15803D] rounded-2xl p-6 sm:p-8"
              >
                <div className="flex items-start gap-4 mb-6">
                  <CheckCircle2 className="w-8 h-8 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mb-1">
                      Data Pesanan Anda Sudah Siap!
                    </h3>
                    <p className="text-base text-slate-700">
                      Satu langkah lagi: tekan tombol hijau di bawah untuk mengirim data ini langsung
                      ke WhatsApp petugas SinyalDesa.
                    </p>
                  </div>
                </div>

                <dl className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 mb-6 text-base">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-600">Nama Lengkap</dt>
                    <dd className="font-semibold text-slate-900">{submittedOrder.fullName}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-slate-200">
                    <dt className="text-slate-600">Nomor WhatsApp</dt>
                    <dd className="font-semibold text-slate-900 tabular-nums">
                      {submittedOrder.phone}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-slate-200">
                    <dt className="text-slate-600">Alamat / Desa</dt>
                    <dd className="font-semibold text-slate-900 sm:text-right max-w-md">
                      {submittedOrder.villageAddress}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-slate-200">
                    <dt className="text-slate-600">Pilihan Paket</dt>
                    <dd className="font-bold text-[#0B4F6C] tabular-nums">
                      {submittedOrder.packageTier.name} ({submittedOrder.packageTier.priceDisplay}/bulan)
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[54px] px-6 py-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-base inline-flex items-center justify-center gap-2.5 transition-colors duration-150"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Kirim Pesanan ke WhatsApp Petugas</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedOrder(null)}
                    className="min-h-[54px] px-5 py-3.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Ubah Data</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
              >
                {/* Package Selection */}
                <fieldset>
                  <legend className="text-base font-bold text-slate-900 mb-3">
                    1. Pilih Paket Bulanan Anda
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PACKAGE_TIERS.map((tier) => {
                      const active = selectedPackageId === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => onChangePackageId(tier.id)}
                          aria-pressed={active}
                          className={`min-h-[68px] p-3.5 rounded-xl border text-left transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'border-2 border-[#0B4F6C] bg-sky-50/70'
                              : 'border-slate-300 bg-white hover:border-slate-400'
                          }`}
                        >
                          <div className="font-display font-bold text-sm text-slate-900">
                            {tier.name}
                          </div>
                          <div className="text-sm font-semibold text-[#0B4F6C] tabular-nums mt-0.5">
                            {tier.priceDisplay} / bln
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="block text-base font-bold text-slate-900 mb-2"
                  >
                    2. Nama Lengkap Anda
                  </label>
                  <input
                    ref={nameInputRef}
                    id="booking-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors({...errors, fullName: undefined});
                    }}
                    placeholder="Contoh: Budi Santoso"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-base text-slate-900 placeholder:text-slate-400 bg-white ${
                      errors.fullName ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-sm font-medium text-red-700 flex items-start gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* WhatsApp Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-base font-bold text-slate-900 mb-2"
                  >
                    3. Nomor HP / WhatsApp yang Bisa Dihubungi
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors({...errors, phone: undefined});
                    }}
                    placeholder="Contoh: 081234567890"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-base text-slate-900 placeholder:text-slate-400 bg-white ${
                      errors.phone ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-2 text-sm font-medium text-red-700 flex items-start gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Village / Address */}
                <div>
                  <label
                    htmlFor="booking-address"
                    className="block text-base font-bold text-slate-900 mb-2"
                  >
                    4. Alamat Lengkap / Nama Desa &amp; Kecamatan
                  </label>
                  <textarea
                    id="booking-address"
                    rows={3}
                    value={villageAddress}
                    onChange={(e) => {
                      setVillageAddress(e.target.value);
                      if (errors.villageAddress) setErrors({...errors, villageAddress: undefined});
                    }}
                    placeholder="Contoh: Dusun Krajan RT 02 RW 01, Desa Sukamaju, Kec. Sumber, Kab. Malang"
                    aria-invalid={Boolean(errors.villageAddress)}
                    className={`w-full px-4 py-3 rounded-xl border text-base text-slate-900 placeholder:text-slate-400 bg-white ${
                      errors.villageAddress ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {errors.villageAddress && (
                    <p className="mt-2 text-sm font-medium text-red-700 flex items-start gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.villageAddress}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[54px] px-6 py-4 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] active:scale-[0.99] text-white font-bold text-base sm:text-lg transition-colors duration-150 cursor-pointer"
                >
                  Pesan Internetmu Sekarang!
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
