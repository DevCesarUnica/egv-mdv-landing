import type { ReactNode } from "react";
import { motion } from "framer-motion";

type ButtonVariant = "gold" | "navy" | "outline" | "whatsapp" | "ghost";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const variantStyles: Record<ButtonVariant, string> = {
  gold: "bg-gradient-gold text-navy-900 shadow-gold hover:shadow-lg",
  navy: "bg-gradient-navy text-white shadow-premium hover:brightness-110",
  outline: "border-2 border-navy-900/15 text-navy-900 hover:border-navy-900/40 bg-white",
  whatsapp: "bg-whatsapp text-white shadow-lg hover:brightness-105",
  ghost: "text-navy-900 hover:bg-navy-900/5",
};

export function Button(props: ButtonProps) {
  const { children, variant = "gold", icon, className = "" } = props;

  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display font-semibold text-sm sm:text-base transition-all duration-200 ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (props.href) {
    return (
      <motion.a
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={classes}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
}
