const WHATSAPP_NUMBER = "5531975106562";

const buildWhatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const siteConfig = {
  brand: "MDV Soluções Financeiras",
  product: "EGV — Empréstimo com Garantia de Veículo",
  domain: "https://egv.mdvsolucoes.com.br",
  institutionalDomain: "https://www.mdvsolucoes.com.br",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "(31) 97510-6562",
  email: "contato@mdvsolucoes.com.br",
  hrEmail: "rh@mdvsolucoes.com.br",
  address: "Belo Horizonte, MG — Brasil",
  cnpj: "60.818.759/0001-08",
  whatsapp: {
    default: buildWhatsappLink("Olá! Quero simular um Empréstimo com Garantia de Veículo (EGV) com a MDV."),
    hero: buildWhatsappLink("Olá! Vim pela página do EGV e quero falar com um especialista."),
    finalCta: buildWhatsappLink("Olá! Quero aproveitar as condições do EGV da MDV."),
  },
  simulateAnchor: "#simulador",
  nav: [
    { label: "Benefícios", href: "#beneficios" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Simulação", href: "#simulador" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
