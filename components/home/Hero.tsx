"use client";

import Link from "next/link";
import ReactDOM from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock3, MapPin, Sparkles } from "lucide-react";
import CallClinicButton from "@/components/common/CallClinicButton";
import ToothScene from "@/components/3d/ToothScene";
import FloatingElements from "@/components/3d/FloatingElements";
import { clinic } from "@/lib/data";

export default function Hero() {
  ReactDOM.preload("/models/maxillary-first-molar.glb", {
    as: "fetch",
    fetchPriority: "high",
  });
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
    <section className="surface-dark relative isolate flex min-h-[46rem] items-center overflow-hidden pt-28 pb-20 text-white sm:pt-32 lg:min-h-[52rem]">
      <div className="grid-glow pointer-events-none absolute inset-0" />
      <FloatingElements />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="max-w-2xl">
          <motion.div {...rise(0.05)}>
            <span className="eyebrow eyebrow-light">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {clinic.name} · {clinic.city}
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.14)}
            className="mt-6 text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.6rem]"
          >
            <span className="heading-gradient-light">Your Smile,</span>
            <br />
            <span className="heading-gradient-light">Our Priority.</span>
          </motion.h1>

          <motion.p
            {...rise(0.24)}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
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
            <Link href="/services" className="btn-glass !bg-white/10 !text-white !border-white/25 hover:!bg-white/20">
              Explore Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.ul
            {...rise(0.44)}
            className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-slate-300"
          >
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-sky-200" aria-hidden="true" />
              {clinic.neighbourhood}, {clinic.city}
            </li>
            <li className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-sky-200" aria-hidden="true" />
              Open Monday – Saturday
            </li>
          </motion.ul>
        </div>

        <motion.div
          {...rise(0.2)}
          className="relative mx-auto h-[22rem] w-full max-w-[34rem] sm:h-[30rem] lg:h-[34rem]"
        >
          <div className="absolute inset-[8%] rounded-full border border-white/10 bg-white/[0.03] shadow-[0_0_120px_-30px_rgba(80,190,235,0.55)] backdrop-blur-sm" />
          <div className="absolute inset-[18%] rounded-full border border-sky-200/10" />
          <div className="absolute inset-0">
            <ToothScene />
          </div>
          <div className="glass-dark absolute bottom-[12%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-sky-100/90">
            <span className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_10px_#7fd4ef]" />
            Modern dental care
          </div>
        </motion.div>
      </div>
    </section>
  );
}
