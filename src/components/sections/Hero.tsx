import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Sparkles, Timer, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { siteConfig } from "@/config/site";

const trustChips = [
  { icon: Timer, label: "Aprovação em até 24h" },
  { icon: ShieldCheck, label: "Contrato transparente" },
  { icon: TrendingUp, label: "Taxas reduzidas" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-24 pt-40 sm:pb-28 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-gradient-mesh" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-blue-accent/30 blur-[90px]" />
      <div className="pointer-events-none absolute -right-16 top-40 h-80 w-80 animate-blob rounded-full bg-gold/20 blur-[100px] [animation-delay:3s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 animate-blob rounded-full bg-emerald/15 blur-[100px] [animation-delay:6s]" />

      <div className="container-egv relative grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-7"
        >
          <Badge tone="gold" icon={<Sparkles size={14} />}>
            Empréstimo com Garantia de Veículo
          </Badge>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
            Empréstimo com Garantia de Veículo com{" "}
            <span className="text-gradient-gold">Taxas Reduzidas</span> e Aprovação Rápida
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-white/70">
            Utilize seu veículo como garantia e tenha acesso a condições exclusivas com atendimento especializado da
            MDV.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href={siteConfig.simulateAnchor} variant="gold">
              Simular Agora
            </Button>
            <Button
              href={siteConfig.whatsapp.hero}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              icon={<WhatsAppIcon size={18} />}
            >
              Falar no WhatsApp
            </Button>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {trustChips.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/75 sm:text-sm"
              >
                <Icon size={15} className="text-gold-light" />
                {label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="relative">
            <div className="relative overflow-hidden rounded-5xl shadow-glow">
              <img
                src="/images/hero-veiculo.webp"
                alt="Veículo utilizado como garantia no Empréstimo com Garantia de Veículo da MDV"
                className="aspect-[3/2] w-full object-cover"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/10 to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>

            <motion.div
              className="absolute -left-6 top-8 flex items-center gap-3 rounded-2xl glass-panel px-4 py-3 shadow-glow"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-emerald text-white">
                <Timer size={16} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-white/60">Aprovação em</p>
                <p className="font-display text-sm font-bold text-white">até 24h</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-6 bottom-10 flex items-center gap-3 rounded-2xl glass-panel px-4 py-3 shadow-glow"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-gold text-navy-900">
                <CheckCircle2 size={16} />
              </span>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold text-white">Sem burocracias</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
