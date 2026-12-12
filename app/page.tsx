import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import VisitUs from "@/components/home/VisitUs";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main id="main" className="home-sections flex-1">
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <GalleryPreview />
      <WhyChooseUs />
      <VisitUs />
    </main>
  );
}
