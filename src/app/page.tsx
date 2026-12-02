import { HeroSection } from "@/components/landing/HeroSection";
import { PhaseCarouselSection } from "@/components/landing/PhaseCarouselSection";
import { ShowcaseGallerySection } from "@/components/landing/ShowcaseGallerySection";
import { MasteryGuaranteeSection } from "@/components/landing/MasteryGuaranteeSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PhaseCarouselSection />
      <ShowcaseGallerySection />
      <MasteryGuaranteeSection />
    </>
  );
}
