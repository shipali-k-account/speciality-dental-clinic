import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CallClinicButton from "@/components/common/CallClinicButton";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import ContactDetails from "@/components/contact/ContactDetails";
import OpeningHours from "@/components/contact/OpeningHours";
import { clinic } from "@/lib/data";

export default function VisitUs() {
  return (
    <section className="section-shell relative overflow-hidden bg-white/45">
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Visit us"
            title={
              <>
                Find us in {clinic.neighbourhood},
                <br className="hidden sm:block" /> {clinic.city}
              </>
            }
            description={`${clinic.addressLines.join(", ")}. Call us with any questions about treatments or opening hours.`}
          />
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <GlassCard className="p-7 sm:p-9">
            <ContactDetails />
          </GlassCard>
          <GlassCard className="p-7 sm:p-9">
            <OpeningHours />
            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <CallClinicButton />
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
