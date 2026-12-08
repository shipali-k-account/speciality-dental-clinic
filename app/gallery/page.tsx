import type { Metadata } from "next";
import PageIntro from "@/components/common/PageIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import CtaBand from "@/components/common/CtaBand";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photographs of Speciality Dental Clinic, its treatment rooms, equipment and team in Boloor, Mangaluru.",
};

export default function GalleryPage() {
  return (
    <main id="main" className="flex-1">
      <PageIntro
        eyebrow="Gallery"
        title="A look inside our clinic"
        description="Photographs from Speciality Dental Clinic — our treatment rooms, equipment and the people who care for you. Select any image to view it larger."
      />
      <GalleryGrid />
      <CtaBand
        title="Planning a visit?"
        description="The clinic is on KRR Road in Boloor, Mangaluru. Call for directions or send an enquiry."
      />
    </main>
  );
}
