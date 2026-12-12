import type { Metadata } from "next";
import { CalendarCheck, ClipboardList, Clock3, ShieldCheck } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import GlassCard from "@/components/common/GlassCard";
import CallClinicButton from "@/components/common/CallClinicButton";
import AppointmentForm from "@/components/appointment/AppointmentForm";
import WhatsAppCard from "@/components/contact/WhatsAppCard";
import { clinic } from "@/lib/data";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Book a dental appointment at ${clinic.name} in ${clinic.neighbourhood}, ${clinic.city}. Choose your service, date and time slot, then send the details to the clinic on WhatsApp.`,
  alternates: { canonical: "/appointment" },
};

const highlights = [
  {
    icon: CalendarCheck,
    title: "Pick your slot",
    text: "Choose a service, date and time that suit you.",
  },
  {
    icon: ShieldCheck,
    title: "Saved securely",
    text: "Your request is stored in the clinic's appointment list.",
  },
];

const beforeVisit = [
  "Arrive about 10 minutes early so we can check you in.",
  "Bring any previous dental reports or X-rays if you have them.",
  "Tell us about allergies or medicines you are taking in the notes.",
];

export default function AppointmentPage() {
  return (
    <main id="main" className="flex-1">
      <PageIntro
        title="Book your visit in a minute"
        description="Fill in your details, tap Send to WhatsApp, and the clinic receives your appointment request instantly."
      >
        <CallClinicButton />
      </PageIntro>

      <section className="section-shell">
        <div className="container-page grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <GlassCard className="p-7 sm:p-9">
              <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-navy">
                <Clock3 className="h-5 w-5 text-ocean" aria-hidden="true" />
                How it works
              </h2>
              <ul className="mt-5 space-y-4">
                {highlights.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
                      <item.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl border border-white/80 bg-white/60 p-4 text-[0.8rem] leading-relaxed text-slate-600">
                Appointments are confirmed by the clinic during opening hours.
                If your tooth is hurting urgently, call{" "}
                <a
                  href={clinic.phoneHref}
                  className="font-semibold text-ocean hover:text-navy"
                >
                  {clinic.phoneDisplay}
                </a>{" "}
                instead.
              </p>
            </GlassCard>

            <GlassCard className="p-7 sm:p-9">
              <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-navy">
                <ClipboardList className="h-5 w-5 text-ocean" aria-hidden="true" />
                Before your visit
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
                {beforeVisit.map((tip) => (
                  <li key={tip} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ocean" />
                    {tip}
                  </li>
                ))}
              </ul>
            </GlassCard>

            <WhatsAppCard />
          </div>

          <AppointmentForm />
        </div>
      </section>
    </main>
  );
}
