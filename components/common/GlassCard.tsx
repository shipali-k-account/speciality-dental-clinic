import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  dark?: boolean;
  interactive?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  dark = false,
  interactive = true,
}: GlassCardProps) {
  return (
    <div
      className={[
        dark ? "glass-dark" : "glass",
        interactive ? "lift" : "",
        "rounded-3xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
