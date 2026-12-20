import type { Metadata } from "next";
import PageIntro from "@/components/common/PageIntro";
import GlassCard from "@/components/common/GlassCard";
import CallClinicButton from "@/components/common/CallClinicButton";
import ContactDetails from "@/components/contact/ContactDetails";
import OpeningHours from "@/components/contact/OpeningHours";
import EnquiryForm from "@/components/contact/EnquiryForm";
import WhatsAppCard from "@/components/contact/WhatsAppCard";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${clinic.name} in ${clinic.neighbourhood}, ${clinic.city}. Find the address, phone number, opening hours, map and enquiry form.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main" className="flex-1">
      <PageIntro
        title="We'd love to hear from you"
        description="Call during opening hours, find directions to the clinic, or share an enquiry using the form."
      >
        <CallClinicButton />
      </PageIntro>

      <section className="section-shell">
        <div className="container-page grid items-start gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <GlassCard className="p-7 sm:p-9">
              <ContactDetails />
            </GlassCard>
            <GlassCard className="p-7 sm:p-9">
              <OpeningHours />
            </GlassCard>
            <WhatsAppCard />
          </div>

          <div className="space-y-6">
            <EnquiryForm />

            <GlassCard className="overflow-hidden p-2" interactive={false}>
              <div className="flex items-center justify-between gap-4 px-4 pb-3 pt-2">
                <h3 className="text-sm font-semibold tracking-tight text-navy">
                  Find the clinic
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
                className="h-64 w-full rounded-2xl border-0 sm:h-72"
                allowFullScreen
              />
            </GlassCard>
          </div>
        </div>
        <p className="container-page mt-4 text-xs text-slate-400">
          Demo website — the map points to the neighbourhood only, not a real
          clinic address.
        </p>
      </section>
    </main>
  );
}
