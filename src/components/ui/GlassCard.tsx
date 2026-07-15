import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  variant?: "dark" | "light";
  className?: string;
}

export function GlassCard({ children, variant = "light", className = "" }: GlassCardProps) {
  const styles =
    variant === "dark"
      ? "glass-panel shadow-glow"
      : "bg-white shadow-premium border border-navy-900/5";

  return <div className={`rounded-4xl ${styles} ${className}`}>{children}</div>;
}
