import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import GlassCard from "@/components/common/GlassCard";
import CallClinicButton from "@/components/common/CallClinicButton";
import ContactDetails from "@/components/contact/ContactDetails";
import OpeningHours from "@/components/contact/OpeningHours";
import EnquiryForm from "@/components/contact/EnquiryForm";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Speciality Dental Clinic in Boloor, Mangaluru. Find the address, phone number, opening hours, map and enquiry form.",
};

export default function ContactPage() {
  return (
    <main id="main" className="flex-1">
      <PageIntro
        eyebrow="Contact us"
        title="We'd love to hear from you"
        description="Call during opening hours, find directions to the clinic, or share an enquiry using the form below."
      >
        <CallClinicButton />
      </PageIntro>

      <section className="section-shell">
        <div className="container-page grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <GlassCard className="p-7 sm:p-9">
              <ContactDetails />
            </GlassCard>
            <GlassCard className="p-7 sm:p-9">
              <OpeningHours />
            </GlassCard>
          </div>

          <EnquiryForm />
        </div>
      </section>

      <section className="pb-22 sm:pb-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Find the clinic
              </span>
              <h2 className="heading-gradient mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Mahendra Arcade, Boloor
              </h2>
            </div>
            <a
              href={clinic.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
            >
              Open in Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-7 overflow-hidden rounded-[2rem] border border-white/80 bg-white/60 p-2 shadow-[0_30px_70px_-45px_rgba(6,34,58,0.7)]">
            <iframe
              title="Map showing the approximate location of Mahendra Arcade, KRR Road, Boloor, Mangaluru"
              src={clinic.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[22rem] w-full rounded-[1.5rem] border-0 sm:h-[30rem]"
              allowFullScreen
            />
          </div>
          <p className="mt-4 text-xs text-slate-400">
            The map shows the address area. Confirm the exact suite with the
            clinic before your visit.
          </p>
        </div>
      </section>
    </main>
  );
}
