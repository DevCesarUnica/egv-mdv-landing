import { Award, Building2, Headset, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  {
    icon: Building2,
    title: "Parte do Grupo MDV Soluções",
    description:
      "O EGV é um produto especializado da MDV, empresa com atuação consolidada em soluções de crédito no Brasil.",
  },
  {
    icon: Headset,
    title: "Atendimento humano de verdade",
    description: "Especialistas dedicados ao EGV acompanham você do primeiro contato até a liberação do crédito.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança e conformidade",
    description: "Operações realizadas dentro das normas do sistema financeiro, com contratos claros e auditáveis.",
  },
  {
    icon: Award,
    title: "Especialistas em garantia veicular",
    description: "Time dedicado exclusivamente a operações com garantia de veículo, com avaliação justa do seu bem.",
  },
];

export function Differentiators() {
  return (
    <section id="diferenciais" className="bg-gradient-to-b from-[#F8FAFC] to-white py-24 sm:py-28">
      <div className="container-egv flex flex-col gap-16">
        <SectionHeading
          kicker="Diferenciais MDV"
          title="A autoridade da MDV, agora especializada em veículos"
          subtitle="Levamos a mesma solidez do crédito consignado MDV para uma nova forma de crédito com garantia."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="flex h-full flex-col gap-4 rounded-4xl border border-navy-900/5 bg-white p-8 shadow-premium">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900/5 text-navy-900">
                  <item.icon size={22} />
                </span>
                <h3 className="font-display text-base font-bold text-navy-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-navy-900/55">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
