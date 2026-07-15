import { Quote, ShieldCheck, Star, UserCheck, Lock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";

const seals = [
  { icon: ShieldCheck, label: "Empresa registrada" },
  { icon: UserCheck, label: "Atendimento humanizado" },
  { icon: Lock, label: "Dados protegidos" },
];

export function SocialProof() {
  return (
    <section id="depoimentos" className="bg-white py-24 sm:py-28">
      <div className="container-egv flex flex-col gap-16">
        <SectionHeading
          kicker="Confiança de quem já contratou"
          title="Clientes satisfeitos com o EGV MDV"
          subtitle="Depoimentos ilustrativos da experiência que buscamos entregar em cada contratação."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.1}>
              <div className="flex h-full flex-col gap-5 rounded-4xl border border-navy-900/5 bg-[#F8FAFC] p-8">
                <Quote className="text-gold" size={28} />
                <p className="flex-1 text-sm leading-relaxed text-navy-900/70 sm:text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-gold text-gold" />
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-navy-900/5 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-navy font-display text-sm font-bold text-white">
                    {testimonial.name.charAt(0)}
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-sm font-bold text-navy-900">{testimonial.name}</p>
                    <p className="text-xs text-navy-900/45">
                      {testimonial.location} · {testimonial.vehicle}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-4 rounded-4xl bg-[#F8FAFC] px-8 py-6">
            {seals.map((seal) => (
              <span
                key={seal.label}
                className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900/70 shadow-sm"
              >
                <seal.icon size={16} className="text-emerald-deep" />
                {seal.label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
