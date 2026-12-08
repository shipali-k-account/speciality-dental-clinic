import type { Metadata } from "next";
import ServiceCategories from "@/components/services/ServiceCategories";
import PageIntro from "@/components/common/PageIntro";
import CallClinicButton from "@/components/common/CallClinicButton";
import CtaBand from "@/components/common/CtaBand";
import { allServices } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore the dental treatments offered at Speciality Dental Clinic in Boloor, Mangaluru, including check-ups, cosmetic dentistry, root canals, laser dentistry and paediatric care.",
};

export default function ServicesPage() {
  return (
    <main id="main" className="flex-1">
      <PageIntro
        eyebrow="Our services"
        title="Care across every stage of your dental health"
        description={`${allServices.length} listed services, organised into preventive, restorative, cosmetic, specialist and paediatric care. Ask the clinic which option is right for you.`}
      >
        <CallClinicButton />
      </PageIntro>
      <ServiceCategories />
      <CtaBand />
    </main>
  );
}
