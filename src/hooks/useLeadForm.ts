import { useState } from "react";
import { siteConfig } from "@/config/site";

export interface LeadFormValues {
  name: string;
  birthDate: string;
  whatsapp: string;
  amount: string;
  vehicle: string;
  vehicleYear: string;
  licensePlate: string;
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
  birthDate: "",
  whatsapp: "",
  amount: "",
  vehicle: "",
  vehicleYear: "",
  licensePlate: "",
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

const clampSegment = (value: string, max: number) => {
  if (value.length < 2) return value;
  return Number(value) > max ? String(max) : value;
};

const formatDateMask = (digits: string) => {
  const day = clampSegment(digits.slice(0, 2), 31);
  const month = clampSegment(digits.slice(2, 4), 12);
  const year = digits.slice(4, 8);

  if (digits.length <= 2) return day;
  if (digits.length <= 4) return `${day}/${month}`;
  return `${day}/${month}/${year}`;
};

const formatLicensePlateMask = (rawValue: string) =>
  rawValue
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 7);

const isValidBirthDate = (value: string) => {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return false;
  const [, day, month, year] = match.map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

const getAge = (value: string) => {
  const [day, month, year] = value.split("/").map(Number);
  const birth = new Date(year, month - 1, day);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const hasHadBirthdayThisYear =
    today.getMonth() > birth.getMonth() || (today.getMonth() === birth.getMonth() && today.getDate() >= birth.getDate());
  if (!hasHadBirthdayThisYear) age -= 1;
  return age;
};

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
  licensePlate: (value) => {
    if (!value.trim()) return "Informe a placa do veículo.";
    if (!/^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(value)) return "Placa inválida. Use o formato ABC1234 ou ABC1D23.";
    return null;
  },
  birthDate: (value) => {
    if (!value.trim()) return "Informe sua data de nascimento.";
    if (!isValidBirthDate(value)) return "Data de nascimento inválida.";
    const age = getAge(value);
    if (age < 18) return "Você precisa ter ao menos 18 anos.";
    if (age > 90) return "Verifique a data de nascimento informada.";
    return null;
  },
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
    `Data de nascimento: ${values.birthDate}`,
    `Telefone: ${values.whatsapp}`,
    "",
    "*Dados da solicitação:*",
    `Valor desejado: R$ ${values.amount}`,
    `Veículo: ${values.vehicle}`,
    `Ano: ${values.vehicleYear}`,
    `Placa: ${values.licensePlate}`,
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
    if (field === "birthDate") value = formatDateMask(rawValue.replace(/\D/g, "").slice(0, 8));
    if (field === "licensePlate") value = formatLicensePlateMask(rawValue);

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
