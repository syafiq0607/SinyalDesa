import {useRef, useState} from 'react';
import {AdvantagesSection} from './components/AdvantagesSection';
import {BookingSection} from './components/BookingSection';
import {FaqSection} from './components/FaqSection';
import {FooterSection} from './components/FooterSection';
import {HeroSection} from './components/HeroSection';
import {HowItWorksSection} from './components/HowItWorksSection';
import {Navbar} from './components/Navbar';
import {PricingSection} from './components/PricingSection';
import {type PackageTier} from './data/sinyalDesaData';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState<PackageTier['id']>('keluarga');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  function scrollToBookingForm(packageId?: PackageTier['id']) {
    if (packageId) {
      setSelectedPackageId(packageId);
    }

    const bookingElement = document.getElementById('pesan');
    if (bookingElement) {
      bookingElement.scrollIntoView({behavior: 'smooth', block: 'start'});
    }

    window.setTimeout(() => {
      nameInputRef.current?.focus({preventScroll: true});
    }, 350);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onBookClick={() => scrollToBookingForm()} />

      <main className="flex-1">
        <HeroSection onBookClick={() => scrollToBookingForm()} />
        <AdvantagesSection />
        <HowItWorksSection />
        <PricingSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={(pkgId) => scrollToBookingForm(pkgId)}
        />
        <BookingSection
          selectedPackageId={selectedPackageId}
          onChangePackageId={setSelectedPackageId}
          nameInputRef={nameInputRef}
        />
        <FaqSection />
      </main>

      <FooterSection onBookClick={() => scrollToBookingForm()} />
    </div>
  );
}
