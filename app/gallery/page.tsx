import type { Metadata } from "next";
import PageIntro from "@/components/common/PageIntro";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import CtaBand from "@/components/common/CtaBand";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Browse illustrative stock photographs used by ${clinic.name} in this demo website, including treatment rooms, equipment and care areas.`,
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main id="main" className="flex-1">
      <PageIntro
        title="A look inside the clinic"
        description="Free stock photographs used for this demo website — treatment rooms, equipment and care areas. Select any image to view it larger."
      />
      <GalleryGrid />
      <CtaBand
        title="Planning a visit?"
        description={`The demo clinic is in ${clinic.neighbourhood}, ${clinic.city}. Call for directions or send an enquiry.`}
      />
    </main>
  );
}
