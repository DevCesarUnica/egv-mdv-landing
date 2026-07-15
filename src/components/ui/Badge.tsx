import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "gold" | "navy" | "emerald" | "light";
  className?: string;
}

const toneStyles: Record<NonNullable<BadgeProps["tone"]>, string> = {
  gold: "bg-gold/10 text-gold-deep border border-gold/30",
  navy: "bg-navy-900/5 text-navy-900 border border-navy-900/10",
  emerald: "bg-emerald/10 text-emerald-deep border border-emerald/30",
  light: "bg-white/10 text-white border border-white/25",
};

export function Badge({ children, icon, tone = "gold", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-display font-semibold uppercase tracking-wide ${toneStyles[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
