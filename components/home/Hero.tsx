"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock3, MapPin } from "lucide-react";
import CallClinicButton from "@/components/common/CallClinicButton";
import ToothScene from "@/components/3d/ToothScene";
import FloatingElements from "@/components/3d/FloatingElements";
import { clinic } from "@/lib/data";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const rise = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay },
        };

  return (
    <section className="surface-light relative isolate flex min-h-[46rem] items-center overflow-hidden border-b border-navy/5 pt-28 pb-20 sm:pt-32 lg:min-h-[52rem]">
      <div className="grid-lines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-ocean/10 blur-3xl" />
      <FloatingElements />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="max-w-2xl">
          <motion.h1
            {...rise(0.14)}
            className="mt-2 text-5xl font-semibold leading-[1.06] tracking-tight text-navy sm:text-6xl lg:text-[4.6rem]"
          >
            Your Smile,
            <br />
            <span className="text-ocean">Our Priority.</span>
          </motion.h1>

          <motion.p
            {...rise(0.24)}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            A thoughtfully rounded range of dental care in {clinic.neighbourhood}, {clinic.city} —
            from routine check-ups and cleaning to restorative, cosmetic, laser
            and paediatric treatments.
          </motion.p>

          <motion.div
            {...rise(0.34)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <CallClinicButton />
            <Link href="/services" className="btn-glass">
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.ul
            {...rise(0.44)}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-slate-600"
          >
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-ocean" aria-hidden="true" />
              {clinic.neighbourhood}, {clinic.city}
            </li>
            <li className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-ocean" aria-hidden="true" />
              Open Monday – Saturday
            </li>
          </motion.ul>
        </div>

        <motion.div
          {...rise(0.2)}
          className="relative mx-auto h-[22rem] w-full max-w-[34rem] sm:h-[30rem] lg:h-[34rem]"
        >
          <div className="absolute inset-[8%] rounded-full border border-ocean/15 bg-white/70 shadow-[0_40px_120px_-50px_rgba(23,134,189,0.6)] backdrop-blur-sm" />
          <div className="absolute inset-[18%] rounded-full border border-ocean/10" />
          <div className="absolute inset-0">
            <ToothScene />
          </div>
          <div className="glass absolute bottom-[12%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-navy">
            <span className="h-2 w-2 rounded-full bg-ocean shadow-[0_0_10px_#1786bd]" />
            Modern dental care
          </div>
        </motion.div>
      </div>
    </section>
  );
}
