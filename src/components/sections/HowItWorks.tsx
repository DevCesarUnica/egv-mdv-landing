import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { steps } from "@/data/steps";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-mesh opacity-60" />
      <div className="container-egv relative flex flex-col gap-16">
        <SectionHeading
          kicker="Do pedido ao dinheiro na conta"
          title="Como funciona o EGV"
          subtitle="Um processo simples, digital e acompanhado de perto pela nossa equipe em cada etapa."
          light
        />

        <div className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.1}>
              <div className="relative flex flex-col gap-4">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <span className="relative z-10 flex h-16 w-16 flex-none items-center justify-center rounded-2xl bg-gradient-gold text-navy-900 shadow-gold">
                    <step.icon size={26} />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-white/10 lg:mt-2">{step.number}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-white/55">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
