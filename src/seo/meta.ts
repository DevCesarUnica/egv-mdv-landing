import { faqItems } from "@/data/faq";
import { siteConfig } from "@/config/site";

export const financialProductJsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialProduct",
  name: "EGV — Empréstimo com Garantia de Veículo",
  description:
    "Empréstimo com garantia de veículo com taxas reduzidas e aprovação rápida, oferecido pela MDV Soluções Financeiras.",
  provider: {
    "@type": "FinancialService",
    name: siteConfig.brand,
    url: siteConfig.institutionalDomain,
  },
  url: siteConfig.domain,
  areaServed: "BR",
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};
