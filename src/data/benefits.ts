import { BadgePercent, Car, CalendarRange, Headset, ShieldCheck, Zap } from "lucide-react";
import type { Benefit } from "@/types";

export const benefits: Benefit[] = [
  {
    icon: BadgePercent,
    title: "Taxas reduzidas",
    description:
      "Por ser uma operação com garantia, o EGV oferece taxas de juros mais competitivas que o crédito pessoal comum.",
  },
  {
    icon: Zap,
    title: "Aprovação rápida",
    description: "Processo 100% digital com análise ágil e resposta em poucas horas após o envio dos documentos.",
  },
  {
    icon: Car,
    title: "Continue usando seu veículo",
    description: "O carro fica apenas como garantia no contrato — você mantém a posse e o uso normalmente.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança e transparência",
    description: "Contrato claro, sem letras miúdas, com todas as condições apresentadas antes da contratação.",
  },
  {
    icon: Headset,
    title: "Atendimento especializado",
    description: "Time MDV dedicado ao EGV para te orientar em cada etapa, do envio de documentos à liberação.",
  },
  {
    icon: CalendarRange,
    title: "Parcelas flexíveis",
    description: "Escolha o prazo que cabe no seu bolso, com parcelas que se ajustam à sua realidade financeira.",
  },
];
