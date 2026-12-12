"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HeartPulse, ShieldCheck, SmilePlus, Sparkles, Stars } from "lucide-react";

const elements = [
  {
    icon: Sparkles,
    className: "left-[6%] top-[18%] h-11 w-11",
    delay: 0,
    duration: 7,
  },
  {
    icon: ShieldCheck,
    className: "right-[8%] top-[14%] h-12 w-12",
    delay: 1.2,
    duration: 8,
  },
  {
    icon: HeartPulse,
    className: "left-[12%] bottom-[20%] h-10 w-10",
    delay: 2,
    duration: 6.5,
  },
  {
    icon: SmilePlus,
    className: "right-[13%] bottom-[24%] h-11 w-11",
    delay: 0.6,
    duration: 7.5,
  },
  {
    icon: Stars,
    className: "right-[26%] top-[8%] h-8 w-8",
    delay: 1.8,
    duration: 9,
  },
];

export default function FloatingElements() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {elements.map(({ icon: Icon, className, delay, duration }, index) => (
        <motion.div
          key={index}
          className={`absolute flex items-center justify-center rounded-2xl border border-ocean/15 bg-white/70 text-ocean shadow-[0_18px_40px_-24px_rgba(23,134,189,0.5)] backdrop-blur-md ${className}`}
          animate={reducedMotion ? undefined : { y: [0, -16, 0] }}
          transition={
            reducedMotion
              ? undefined
              : {
                  duration,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        >
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </motion.div>
      ))}
      <div className="animate-breathe absolute left-[18%] top-[42%] h-40 w-40 rounded-full bg-sky-300/20 blur-3xl" />
      <div className="animate-breathe absolute bottom-[12%] right-[18%] h-52 w-52 rounded-full bg-cyan-200/25 blur-3xl" />
    </div>
  );
}
