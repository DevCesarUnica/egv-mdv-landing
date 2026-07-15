import { useState } from "react";
import { siteConfig } from "@/config/site";

export interface LeadFormValues {
  name: string;
  whatsapp: string;
  amount: string;
  vehicle: string;
  vehicleYear: string;
  employmentType: string;
  occupation: string;
}

type FieldName = keyof LeadFormValues;

export const EMPLOYMENT_TYPES = [
  { value: "clt", label: "CLT (Empregado com carteira assinada)" },
  { value: "autonomo", label: "Autônomo" },
  { value: "prestador", label: "Prestador de Serviço" },
];

export const VEHICLE_YEARS = (() => {
  const currentYear = new Date().getFullYear();
  const oldestYear = 2001;
  return Array.from({ length: currentYear - oldestYear + 1 }, (_, index) => {
    const year = currentYear - index;
    return { value: String(year), label: String(year) };
  });
})();

const initialValues: LeadFormValues = {
  name: "",
  whatsapp: "",
  amount: "",
  vehicle: "",
  vehicleYear: "",
  employmentType: "",
  occupation: "",
};

const formatPhoneMask = (digits: string) => {
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
};

const formatAmountMask = (digits: string) => (digits ? Number(digits).toLocaleString("pt-BR") : "");

const validators: Record<FieldName, (value: string) => string | null> = {
  name: (value) => {
    if (!value.trim()) return "Informe seu nome completo.";
    if (value.trim().length < 3) return "O nome deve ter pelo menos 3 caracteres.";
    return null;
  },
  whatsapp: (value) => {
    const digits = value.replace(/\D/g, "");
    if (!digits) return "Informe seu WhatsApp.";
    if (digits.length < 10 || digits.length > 11) return "Número de WhatsApp inválido. Use o formato (99) 99999-9999.";
    return null;
  },
  amount: (value) => {
    const digits = value.replace(/\D/g, "");
    if (!value.trim()) return "Informe o valor desejado.";
    if (!digits || Number(digits) === 0) return "Informe um valor maior que zero.";
    return null;
  },
  vehicle: (value) => (value.trim().length === 0 ? "Informe a marca e o modelo do veículo." : null),
  vehicleYear: (value) => (value ? null : "Selecione o ano do veículo."),
  employmentType: (value) => (value ? null : "Selecione seu vínculo empregatício."),
  occupation: (value) => {
    if (!value.trim()) return "Informe sua profissão/ocupação.";
    if (value.trim().length < 2) return "Informe ao menos 2 caracteres.";
    return null;
  },
};

const buildWhatsAppMessage = (values: LeadFormValues) => {
  const employmentLabel =
    EMPLOYMENT_TYPES.find((option) => option.value === values.employmentType)?.label ?? values.employmentType;

  return [
    "Olá! Gostaria de solicitar uma simulação de Empréstimo com Garantia de Veículo (EGV) com a MDV.",
    "",
    "*Dados do cliente:*",
    `Nome: ${values.name}`,
    `Telefone: ${values.whatsapp}`,
    "",
    "*Dados da solicitação:*",
    `Valor desejado: R$ ${values.amount}`,
    `Veículo: ${values.vehicle}`,
    `Ano: ${values.vehicleYear}`,
    `Vínculo empregatício: ${employmentLabel}`,
    `Profissão: ${values.occupation}`,
  ].join("\n");
};

export function useLeadForm() {
  const [values, setValues] = useState<LeadFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string | null>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const setField = (field: FieldName, rawValue: string) => {
    let value = rawValue;
    if (field === "whatsapp") value = formatPhoneMask(rawValue.replace(/\D/g, "").slice(0, 11));
    if (field === "amount") value = formatAmountMask(rawValue.replace(/\D/g, ""));

    setValues((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validators[field](value) }));
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validators[field](values[field]) }));
  };

  const handleSubmit = () => {
    const allErrors = Object.fromEntries(
      (Object.keys(validators) as FieldName[]).map((field) => [field, validators[field](values[field])]),
    ) as Record<FieldName, string | null>;

    setErrors(allErrors);
    setTouched(Object.fromEntries((Object.keys(validators) as FieldName[]).map((field) => [field, true])));

    const hasError = Object.values(allErrors).some((error) => error !== null);
    if (hasError) return;

    const message = buildWhatsAppMessage(values);
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  };

  return { values, errors, submitted, setField, handleBlur, handleSubmit, reset };
}
