import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MdvLogo } from "@/components/logo/MdvLogo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { siteConfig } from "@/config/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy-900/95 shadow-premium backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container-egv flex h-24 items-center justify-between">
        <div className="flex items-center gap-4">
          <MdvLogo />
          <span className="hidden h-8 w-px bg-white/15 sm:block" />
          <Badge tone="gold" className="hidden sm:inline-flex">
            Produto Especializado EGV
          </Badge>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-sm font-semibold text-white/80 transition-colors hover:text-gold-light"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href={siteConfig.whatsapp.default} target="_blank" rel="noopener noreferrer" variant="whatsapp" icon={<WhatsAppIcon size={18} />}>
            WhatsApp
          </Button>
          <Button href={siteConfig.simulateAnchor} variant="gold">
            Simular Agora
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
          aria-label="Abrir menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-navy-900/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container-egv flex flex-col gap-5 pb-8 pt-2">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-base font-semibold text-white/85"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <Button
                  href={siteConfig.whatsapp.default}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  icon={<WhatsAppIcon size={18} />}
                >
                  WhatsApp
                </Button>
                <Button href={siteConfig.simulateAnchor} variant="gold">
                  Simular Agora
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
