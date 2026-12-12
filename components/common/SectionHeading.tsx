import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={[
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? (
        <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</span>
      ) : null}
      <h2
        id={id}
        className={[
          eyebrow ? "mt-5" : "",
          "text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.7rem]",
          light ? "heading-gradient-light" : "heading-gradient",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
