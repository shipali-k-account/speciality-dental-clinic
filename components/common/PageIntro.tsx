import type { ReactNode } from "react";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export default function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <section className="surface-dark relative overflow-hidden pb-22 pt-36 text-white sm:pb-28 sm:pt-44">
      <div className="grid-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-300/15 blur-3xl" />
      <div className="container-page relative">
        <span className="eyebrow eyebrow-light">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
          {eyebrow}
        </span>
        <h1 className="heading-gradient-light mt-6 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
        {children ? <div className="mt-9">{children}</div> : null}
      </div>
    </section>
  );
}
