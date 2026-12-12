import { CalendarCheck2, Clock3, MapPin, ShieldCheck } from "lucide-react";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import { allServices, clinic } from "@/lib/data";

const facts = [
  {
    icon: ShieldCheck,
    title: "Breadth of care",
    text: `${allServices.length} listed dental services — from routine check-ups to oral surgery.`,
  },
  {
    icon: Clock3,
    title: "Saturday opening",
    text: "Open 10:00 AM – 2:00 PM on Saturdays, and 9:30 AM – 6:30 PM Monday to Friday.",
  },
  {
    icon: CalendarCheck2,
    title: "Emergency care",
    text: "Emergency care is among the services offered during opening hours.",
  },
  {
    icon: MapPin,
    title: `Local to ${clinic.neighbourhood}`,
    text: clinic.addressLines.join(", "),
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-shell relative overflow-hidden bg-mist/60">
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="container-page relative">
        <SectionHeading
          title={
            <>
              The details that make
              <br className="hidden sm:block" /> a visit easier
            </>
          }
          description="Straightforward information about what the clinic offers and where to find it."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, title, text }) => (
            <GlassCard key={title} className="p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ocean/20 bg-ocean/10 text-ocean">
                <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
