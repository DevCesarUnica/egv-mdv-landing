import { CheckCircle2, Clock, ShieldCheck, Timer } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { SelectField } from "@/components/ui/SelectField";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { EMPLOYMENT_TYPES, VEHICLE_YEARS, useLeadForm } from "@/hooks/useLeadForm";

const trustPoints = [
  "Aprovação em poucas horas",
  "Liberação em até 24h úteis, direto na sua conta",
  "Você continua usando seu veículo normalmente",
  "Analisamos negativados com condições flexíveis",
];

export function Simulator() {
  const { values, errors, submitted, setField, handleBlur, handleSubmit, reset } = useLeadForm();

  return (
    <section id="simulador" className="relative z-10 -mt-16 pb-24 sm:-mt-24 sm:pb-28">
      <div className="container-egv">
        <Reveal>
          <div className="overflow-hidden rounded-5xl border border-navy-900/5 bg-white shadow-premium">
            <div className="grid lg:grid-cols-2">
              <div className="flex flex-col gap-8 p-8 sm:p-12">
                <div className="flex flex-col gap-3">
                  <Badge tone="gold">Simulação Personalizada</Badge>
                  <h2 className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                    Solicite sua simulação do EGV
                  </h2>
                  <p className="text-sm text-navy-900/55 sm:text-base">
                    Preencha seus dados e fale direto com um especialista da MDV pelo WhatsApp. Sujeito a análise de
                    crédito e avaliação do veículo.
                  </p>
                </div>

                {submitted ? (
                  <div className="flex flex-col items-start gap-4 rounded-3xl bg-emerald/10 p-6">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-white">
                      <CheckCircle2 size={24} />
                    </span>
                    <p className="font-display text-lg font-bold text-navy-900">
                      Recebemos seus dados!
                    </p>
                    <p className="text-sm text-navy-900/60">
                      Nossa equipe já recebeu sua solicitação e entrará em contato pelo WhatsApp em instantes.
                    </p>
                    <Button variant="outline" onClick={reset}>
                      Nova simulação
                    </Button>
                  </div>
                ) : (
                  <form
                    className="flex flex-col gap-4"
                    onSubmit={(event) => {
                      event.preventDefault();
                      handleSubmit();
                    }}
                  >
                    <TextField
                      label="Nome completo"
                      name="name"
                      value={values.name}
                      onChange={(value) => setField("name", value)}
                      onBlur={() => handleBlur("name")}
                      error={errors.name}
                      placeholder="Seu nome completo"
                      required
                    />
                    <TextField
                      label="Data de nascimento"
                      name="birthDate"
                      inputMode="numeric"
                      value={values.birthDate}
                      onChange={(value) => setField("birthDate", value)}
                      onBlur={() => handleBlur("birthDate")}
                      error={errors.birthDate}
                      placeholder="DD/MM/AAAA"
                      required
                    />
                    <TextField
                      label="WhatsApp"
                      name="whatsapp"
                      type="tel"
                      inputMode="tel"
                      value={values.whatsapp}
                      onChange={(value) => setField("whatsapp", value)}
                      onBlur={() => handleBlur("whatsapp")}
                      error={errors.whatsapp}
                      placeholder="(11) 99999-9999"
                      required
                    />
                    <TextField
                      label="Valor desejado"
                      name="amount"
                      inputMode="numeric"
                      value={values.amount}
                      onChange={(value) => setField("amount", value)}
                      onBlur={() => handleBlur("amount")}
                      error={errors.amount}
                      placeholder="0"
                      prefix="R$"
                      required
                    />
                    <TextField
                      label="Veículo (marca e modelo)"
                      name="vehicle"
                      value={values.vehicle}
                      onChange={(value) => setField("vehicle", value)}
                      onBlur={() => handleBlur("vehicle")}
                      error={errors.vehicle}
                      placeholder="Ex: Hyundai HB20"
                      required
                    />
                    <SelectField
                      label="Ano do veículo"
                      name="vehicleYear"
                      value={values.vehicleYear}
                      onChange={(value) => setField("vehicleYear", value)}
                      onBlur={() => handleBlur("vehicleYear")}
                      error={errors.vehicleYear}
                      options={VEHICLE_YEARS}
                      placeholder="Ano do veículo"
                      required
                    />
                    <TextField
                      label="Placa do veículo"
                      name="licensePlate"
                      value={values.licensePlate}
                      onChange={(value) => setField("licensePlate", value)}
                      onBlur={() => handleBlur("licensePlate")}
                      error={errors.licensePlate}
                      placeholder="ABC1234 ou ABC1D23"
                      required
                    />
                    <SelectField
                      label="Vínculo empregatício"
                      name="employmentType"
                      value={values.employmentType}
                      onChange={(value) => setField("employmentType", value)}
                      onBlur={() => handleBlur("employmentType")}
                      error={errors.employmentType}
                      options={EMPLOYMENT_TYPES}
                      placeholder="Selecione seu vínculo"
                      required
                    />
                    <TextField
                      label="Profissão / Ocupação"
                      name="occupation"
                      value={values.occupation}
                      onChange={(value) => setField("occupation", value)}
                      onBlur={() => handleBlur("occupation")}
                      error={errors.occupation}
                      placeholder="Ex: Motorista, Eletricista, Analista..."
                      required
                    />

                    <Button type="submit" variant="whatsapp" icon={<WhatsAppIcon size={18} />} className="mt-2">
                      Simular Agora
                    </Button>
                  </form>
                )}
              </div>

              <div className="relative flex flex-col justify-between gap-8 bg-gradient-navy p-8 text-white sm:p-12">
                <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-gold/15 blur-[80px]" />

                <div className="relative flex flex-col gap-4">
                  <span className="text-xs font-semibold uppercase tracking-wide text-white/50">
                    Por que simular com a MDV
                  </span>
                  <ul className="flex flex-col gap-3">
                    {trustPoints.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                        <ShieldCheck size={18} className="mt-0.5 shrink-0 text-gold-light" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative grid grid-cols-2 gap-4">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <Timer className="mb-2 text-gold-light" size={20} />
                    <p className="text-[11px] font-medium text-white/50">Valor mínimo</p>
                    <p className="font-display text-lg font-bold">A partir de R$ 5.000</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <Clock className="mb-2 text-emerald" size={20} />
                    <p className="text-[11px] font-medium text-white/50">Valor máximo</p>
                    <p className="font-display text-lg font-bold">Até 70% do veículo</p>
                  </div>
                </div>

                <p className="relative text-[11px] leading-relaxed text-white/35">
                  Simulação ilustrativa. Valores finais dependem de análise de crédito, do veículo ofertado em
                  garantia e das condições vigentes no momento da contratação.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
