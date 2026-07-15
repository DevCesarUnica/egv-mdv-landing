import { Calculator, CheckCircle2, FileText, Wallet } from "lucide-react";
import type { Step } from "@/types";

export const steps: Step[] = [
  {
    number: "01",
    icon: Calculator,
    title: "Simule online",
    description: "Informe o valor desejado e o prazo. Em segundos você já vê uma estimativa da sua parcela.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Envie seus documentos",
    description: "Documentação do veículo e dados pessoais, tudo pelo celular ou computador, sem burocracia.",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Aprovação especializada",
    description: "Nossa equipe analisa sua proposta e retorna com a condição aprovada para o seu perfil.",
  },
  {
    number: "04",
    icon: Wallet,
    title: "Dinheiro na conta",
    description: "Assinado o contrato, o valor é liberado diretamente na sua conta bancária.",
  },
];
