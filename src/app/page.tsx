import HeroSection from '@/components/home/HeroSection';
import ProductTour from '@/components/home/ProductTour';
import FieldBand from '@/components/home/FieldBand';
import TrustBar from '@/components/home/TrustBar';
import PainSection from '@/components/home/PainSection';
import ModulesSection from '@/components/home/ModulesSection';
import SpecificsSection from '@/components/home/SpecificsSection';
import BottomCta from '@/components/home/BottomCta';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductTour />
      <TrustBar />
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <PainSection />
        <ModulesSection />
        <SpecificsSection />
      </div>
      <FieldBand />
      <BottomCta />
    </>
  );
}
