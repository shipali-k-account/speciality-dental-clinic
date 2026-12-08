import type { Metadata } from "next";
import Image from "next/image";
import { Camera, MapPin, UserRound } from "lucide-react";
import PageIntro from "@/components/common/PageIntro";
import GlassCard from "@/components/common/GlassCard";
import SectionHeading from "@/components/common/SectionHeading";
import CtaBand from "@/components/common/CtaBand";
import { aboutImage, clinic, galleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Speciality Dental Clinic, located on KRR Road in Boloor, Mangaluru, and the range of dental care available.",
};

export default function AboutPage() {
  const locationImage = galleryImages[3];

  return (
    <main id="main" className="flex-1">
      <PageIntro
        eyebrow="About us"
        title="A dental clinic in the heart of Boloor"
        description="Speciality Dental Clinic is located in Kodailbail, Mangaluru, offering a considered range of dental treatments with clear information and convenient opening hours."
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
              We are on the second floor of Mahendra Arcade on KRR Road, Boloor,
              Kodailbail, Mangaluru 575003. The clinic is open Monday to Friday
              from 11:00 AM to 7:00 PM and Saturday from 2:00 PM to 7:00 PM.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Call {clinic.phoneDisplay} to ask about a treatment or to plan a
              visit. Details about the dental team will be added once the clinic
              provides confirmed information.
            </p>
            <p className="mt-5 text-xs text-slate-400">
              Photograph shown is illustrative stock imagery from Pexels, not a
              photograph of the clinic.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our team & space"
            title="Information still to come"
            description="This page will grow as the clinic shares confirmed details about its team and premises."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <GlassCard className="p-7 sm:p-9" interactive={false}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-ocean/40 bg-ocean/5 text-ocean">
                <UserRound className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">
                Dentist profile
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Dentist names, qualifications and experience will be added here
                once the clinic provides them. No details have been assumed.
              </p>
            </GlassCard>

            <GlassCard className="p-7 sm:p-9" interactive={false}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-ocean/40 bg-ocean/5 text-ocean">
                <Camera className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-navy">
                Facilities &amp; photographs
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Photographs of the actual clinic, treatment rooms and equipment
                will appear here when supplied. The image below is illustrative
                stock imagery only.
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
              Illustrative image — clinic photographs pending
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
