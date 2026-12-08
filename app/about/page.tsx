import type { Metadata } from "next";
import Image from "next/image";
import { Camera, MapPin, UserRound } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import CtaBand from "@/components/common/CtaBand";
import { aboutImage, clinic, galleryImages, team } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${clinic.name}, located in ${clinic.neighbourhood}, ${clinic.city}, and the range of dental care available.`,
};

export default function AboutPage() {
  const locationImage = galleryImages[3];

  return (
    <main id="main" className="flex-1">
      <PageIntro
        eyebrow="About us"
        title={`A dental clinic in the heart of ${clinic.neighbourhood}`}
        description={`${clinic.name} is located in ${clinic.neighbourhood}, ${clinic.city}, offering a considered range of dental treatments with clear information and convenient opening hours.`}
      />

      <section className="section-shell bg-mist/40">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/80 shadow-[0_35px_80px_-45px_rgba(6,34,58,0.7)]">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  Focused on the care
                  <br className="hidden sm:block" /> you need
                </>
              }
              description="From a simple check-up to a more involved procedure, the clinic offers treatments across preventive, restorative, cosmetic, laser and paediatric dentistry."
            />
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              You can find us at {clinic.addressLines.join(", ")}. The clinic is
              open Monday to Friday from 9:30 AM to 6:30 PM and Saturday from
              10:00 AM to 2:00 PM.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Call {clinic.phoneDisplay} or email {clinic.email} to ask about a
              treatment or to plan a visit.
            </p>
            <p className="mt-5 text-xs text-slate-400">
              Demo website — the team, contact details and photographs shown
              here are illustrative only.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our team"
            title="Meet the people behind the smiles"
            description="A fictional team created for this demo website, here to show how team profiles would appear."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {team.map((member) => (
              <GlassCard key={member.name} className="p-7" interactive={false}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-ocean/40 bg-ocean/5 text-ocean">
                  <UserRound className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ocean">{member.role}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
                  {member.qualification} · {member.experience}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {member.bio}
                </p>
              </GlassCard>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-1">
            <GlassCard className="p-7 sm:p-9" interactive={false}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-ocean/40 bg-ocean/5 text-ocean">
                <Camera className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">
                Our space
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                A look at the treatment rooms, equipment and care areas. The
                photographs below and throughout this demo are free stock
                images, not photographs of a real clinic.
              </p>
            </GlassCard>
          </div>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/80 shadow-[0_35px_80px_-45px_rgba(6,34,58,0.7)] lg:aspect-[21/9]">
            <Image
              src={locationImage.src}
              alt={locationImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 72rem"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-medium text-navy backdrop-blur-md">
              <MapPin className="h-4 w-4 text-ocean" aria-hidden="true" />
              Illustrative image — demo gallery
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Would you like to visit the clinic?"
        description="Find the address, opening hours and an enquiry form on our contact page."
      />
    </main>
  );
}
