import { useState } from "react";
import { Instagram, Linkedin, MapPin, Mail, Briefcase } from "lucide-react";
import { MdvLogo } from "@/components/logo/MdvLogo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { PrivacyPolicyModal } from "@/components/layout/PrivacyPolicyModal";
import { TermsOfUseModal } from "@/components/layout/TermsOfUseModal";
import { siteConfig } from "@/config/site";

const columns = [
  {
    title: "Empresa",
    links: [
      { label: "Sobre Nós", href: siteConfig.institutionalDomain },
      { label: "Como Funciona", href: "#como-funciona" },
      { label: "Nossos Diferenciais", href: "#diferenciais" },
      { label: "Depoimentos", href: "#depoimentos" },
    ],
  },
  {
    title: "Crédito Consignado",
    links: [
      { label: "Consignado CLT", href: siteConfig.institutionalDomain },
      { label: "Simular Agora", href: "#simulador" },
      { label: "Perguntas Frequentes", href: "#faq" },
      { label: "Documentos Necessários", href: "#faq" },
    ],
  },
  {
    title: "Institucional",
    links: [
      { label: "Política de Privacidade", modal: "privacy" as const },
      { label: "Termos de Uso", modal: "terms" as const },
    ],
  },
];

export function Footer() {
  const [openModal, setOpenModal] = useState<"privacy" | "terms" | null>(null);

  return (
    <footer className="bg-navy-900 pt-20 text-white/70">
      <div className="container-egv">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <MdvLogo imgClassName="h-[80px]" />
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              Especialistas em Crédito Consignado CLT. Oferecemos as melhores condições do mercado com segurança,
              transparência e agilidade incomparáveis.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-gold hover:text-navy-900"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-gold hover:text-navy-900"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">{column.title}</h4>
              {column.links.map((link) =>
                "modal" in link ? (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => setOpenModal(link.modal)}
                    className="text-left text-sm text-white/55 hover:text-gold-light"
                  >
                    {link.label}
                  </button>
                ) : (
                  <a key={link.label} href={link.href} className="text-sm text-white/55 hover:text-gold-light">
                    {link.label}
                  </a>
                ),
              )}
            </div>
          ))}
        </div>

        <div className="grid gap-10 border-t border-white/10 py-10 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">Contato</h4>
            <a
              href={siteConfig.whatsapp.default}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white/55 hover:text-whatsapp"
            >
              <WhatsAppIcon size={15} className="text-whatsapp" /> {siteConfig.whatsappDisplay}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-sm text-white/55 hover:text-gold-light">
              <Mail size={15} /> {siteConfig.email}
            </a>
            <span className="flex items-center gap-2 text-sm text-white/55">
              <MapPin size={15} /> {siteConfig.address}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white">Trabalhe Conosco</h4>
            <p className="text-sm text-white/55">Faça parte do nosso time</p>
            <a href={`mailto:${siteConfig.hrEmail}`} className="flex items-center gap-2 text-sm text-white/55 hover:text-gold-light">
              <Briefcase size={15} /> {siteConfig.hrEmail}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} MDV Soluções. Todos os direitos reservados. CNPJ: {siteConfig.cnpj}
          </p>
          <a
            href={siteConfig.institutionalDomain}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-light"
          >
            www.mdvsolucoes.com.br
          </a>
        </div>

        <p className="max-w-3xl pb-8 text-[11px] leading-relaxed text-white/35">
          MDV Soluções é uma correspondente bancária devidamente registrada junto ao Banco Central do Brasil. As
          taxas e condições apresentadas são meramente ilustrativas e sujeitas à análise de crédito, margem
          consignável disponível e políticas dos bancos parceiros. Informações protegidas pela Lei nº 13.709/2018
          (LGPD).
        </p>
      </div>

      <PrivacyPolicyModal open={openModal === "privacy"} onClose={() => setOpenModal(null)} />
      <TermsOfUseModal open={openModal === "terms"} onClose={() => setOpenModal(null)} />
    </footer>
  );
}
