import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { siteConfig } from "@/config/site";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-navy py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-gold/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 animate-blob rounded-full bg-blue-accent/25 blur-[100px] [animation-delay:4s]" />

      <div className="container-egv relative">
        <Reveal>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Seu veículo pode <span className="text-gradient-gold">valer mais</span> do que você imagina
            </h2>
            <p className="max-w-xl text-lg text-white/70">
              Simule agora e descubra em minutos as condições exclusivas do EGV MDV para o seu perfil.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button href={siteConfig.simulateAnchor} variant="gold" icon={<ArrowRight size={18} />}>
                Simular Agora
              </Button>
              <Button
                href={siteConfig.whatsapp.finalCta}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                icon={<WhatsAppIcon size={18} />}
              >
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
