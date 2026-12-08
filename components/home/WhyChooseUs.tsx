import { CalendarCheck2, Clock3, MapPin, ShieldCheck } from "lucide-react";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import { allServices } from "@/lib/data";

const facts = [
  {
    icon: ShieldCheck,
    title: "Breadth of care",
    text: `${allServices.length} listed dental services — from routine check-ups to oral surgery.`,
  },
  {
    icon: Clock3,
    title: "Saturday opening",
    text: "Open 2:00 PM – 7:00 PM on Saturdays, and 11:00 AM – 7:00 PM Monday to Friday.",
  },
  {
    icon: CalendarCheck2,
    title: "Emergency care",
    text: "Emergency care is among the services offered during opening hours.",
  },
  {
    icon: MapPin,
    title: "Local to Boloor",
    text: "Second floor, Mahendra Arcade, KRR Road, Kodailbail, Mangaluru.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="surface-dark section-shell relative overflow-hidden text-white">
      <div className="grid-glow pointer-events-none absolute inset-0" />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Why choose us"
          title={
            <>
              The details that make
              <br className="hidden sm:block" /> a visit easier
            </>
          }
          description="Straightforward information about what the clinic offers and where to find it."
          light
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, title, text }) => (
            <GlassCard key={title} dark className="p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-sky-200">
                <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
