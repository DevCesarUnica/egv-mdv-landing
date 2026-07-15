import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { Reveal } from "@/components/ui/Reveal";
import { faqItems } from "@/data/faq";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F8FAFC] py-24 sm:py-28">
      <div className="container-egv flex flex-col gap-16">
        <SectionHeading
          kicker="Tire suas dúvidas"
          title="Perguntas frequentes sobre o EGV"
          subtitle="Reunimos as dúvidas mais comuns de quem está considerando o Empréstimo com Garantia de Veículo."
        />

        <Reveal className="mx-auto flex w-full max-w-3xl flex-col gap-4">
          {faqItems.map((item, index) => (
            <AccordionItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
