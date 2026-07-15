import type { LucideIcon } from "lucide-react";

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Step {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  location: string;
  vehicle: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}
