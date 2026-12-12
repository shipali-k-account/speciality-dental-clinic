import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CallClinicButton from "@/components/common/CallClinicButton";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import ContactDetails from "@/components/contact/ContactDetails";
import { clinic } from "@/lib/data";

export default function VisitUs() {
  return (
    <section className="section-shell relative overflow-hidden bg-white/45">
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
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

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-2">
          <GlassCard className="p-6 sm:p-7" interactive={false}>
            <ContactDetails />
            <div className="mt-6 border-t border-slate-200/80 pt-5">
              <CallClinicButton />
            </div>
          </GlassCard>

          <GlassCard
            className="flex flex-col overflow-hidden p-2"
            interactive={false}
          >
            <div className="flex items-center justify-between gap-4 px-4 pb-3 pt-2">
              <h3 className="text-sm font-semibold tracking-tight text-navy">
                {clinic.neighbourhood}, {clinic.city}
              </h3>
              <a
                href={clinic.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ocean transition-colors hover:text-navy"
              >
                Open in Maps
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <iframe
              title={`Map showing ${clinic.neighbourhood}, ${clinic.city}`}
              src={clinic.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-64 w-full rounded-2xl border-0 sm:h-72 lg:min-h-64 lg:flex-1"
              allowFullScreen
            />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
