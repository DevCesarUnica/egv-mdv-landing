import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatButton } from "@/components/layout/WhatsAppFloatButton";
import { Hero } from "@/components/sections/Hero";
import { Simulator } from "@/components/sections/Simulator";
import { Benefits } from "@/components/sections/Benefits";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Differentiators } from "@/components/sections/Differentiators";
import { SocialProof } from "@/components/sections/SocialProof";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/seo/JsonLd";
import { faqJsonLd, financialProductJsonLd } from "@/seo/meta";

function App() {
  return (
    <>
      <JsonLd data={financialProductJsonLd} />
      <JsonLd data={faqJsonLd} />

      <Header />
      <main>
        <Hero />
        <Simulator />
        <Benefits />
        <HowItWorks />
        <Differentiators />
        <SocialProof />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloatButton />
    </>
  );
}

export default App;
