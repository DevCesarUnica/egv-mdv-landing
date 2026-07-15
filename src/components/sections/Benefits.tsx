import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/data/benefits";

export function Benefits() {
  return (
    <section id="beneficios" className="bg-white py-24 sm:py-28">
      <div className="container-egv flex flex-col gap-16">
        <SectionHeading
          kicker="Por que escolher o EGV"
          title="Benefícios pensados para o seu bolso"
          subtitle="Uma linha de crédito desenhada para quem quer condições melhores sem abrir mão do próprio veículo."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group flex h-full flex-col gap-4 rounded-4xl border border-navy-900/5 bg-white p-8 shadow-premium"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-navy text-white transition-transform duration-300 group-hover:scale-110">
                  <benefit.icon size={24} />
                </span>
                <h3 className="font-display text-lg font-bold text-navy-900">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-navy-900/55">{benefit.description}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
