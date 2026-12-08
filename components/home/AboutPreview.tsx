import { ArrowRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import { aboutImage, clinic } from "@/lib/data";

export default function AboutPreview() {
  return (
    <section className="section-shell relative overflow-hidden bg-mist/45">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/80 shadow-[0_35px_80px_-45px_rgba(6,34,58,0.7)]">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
          </div>
          <GlassCard className="absolute -bottom-8 right-0 hidden max-w-[16rem] gap-3 p-5 sm:flex">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-medium leading-snug text-navy">
              {clinic.neighbourhood}, {clinic.city}
              <span className="mt-1 block text-xs font-normal text-slate-500">
                {clinic.addressLines[0]}
              </span>
            </p>
          </GlassCard>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="About the clinic"
            title={
              <>
                Dental care that keeps
                <br className="hidden sm:block" /> your smile in focus
              </>
            }
            description={`${clinic.name} is a dental practice in ${clinic.neighbourhood}, ${clinic.city}, offering a broad range of treatments from everyday check-ups to restorative, cosmetic, laser and paediatric care.`}
          />
          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            You can find us at {clinic.addressLines.join(", ")}, with opening
            hours across Monday to Saturday. Call us to ask about a treatment or
            to plan a visit.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <GlassCard className="flex items-start gap-3 p-4" interactive={false}>
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-ocean" aria-hidden="true" />
              <p className="text-sm leading-snug text-navy">
                Preventive, restorative, cosmetic, laser & paediatric services
              </p>
            </GlassCard>
            <GlassCard className="flex items-start gap-3 p-4" interactive={false}>
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-ocean" aria-hidden="true" />
              <p className="text-sm leading-snug text-navy">
                Clear information before you decide on any treatment
              </p>
            </GlassCard>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ocean transition-colors hover:text-navy"
          >
            Learn More
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <p className="mt-4 text-xs text-slate-400">
            Demo website — photograph is illustrative stock imagery.
          </p>
        </div>
      </div>
    </section>
  );
}
