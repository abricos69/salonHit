import { Hero } from "@/features/home/Hero";
import { PromosSection } from "@/features/home/PromosSection";
import { ServicesSection } from "@/features/home/ServicesSection";
import { WhyUsSection } from "@/features/home/WhyUsSection";
import { AboutTeaser } from "@/features/home/AboutTeaser";
import { GallerySection } from "@/features/home/GallerySection";
import { BookingSection } from "@/components/contact/BookingSection";

export function HomeView() {
  return (
    <>
      <Hero />
      <PromosSection />
      <ServicesSection />
      <WhyUsSection />
      <AboutTeaser />
      <GallerySection />
      <BookingSection />
    </>
  );
}
