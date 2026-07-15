import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <Reveal>
      <div className={`flex max-w-2xl flex-col gap-4 ${alignment} ${className}`}>
        {kicker && (
          <span
            className={`font-display text-xs font-bold uppercase tracking-[0.2em] ${
              light ? "text-gold-light" : "text-gold-deep"
            }`}
          >
            {kicker}
          </span>
        )}
        <h2
          className={`font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${
            light ? "text-white" : "text-navy-900"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-navy-900/60"}`}>
            {subtitle}
          </p>
        )}
      </div>
    </Reveal>
  );
}
