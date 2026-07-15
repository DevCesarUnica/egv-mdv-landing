import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#071530",
          900: "#0A1F44",
          800: "#0D2751",
          700: "#123D91",
          600: "#0E2D6E",
        },
        blue: {
          accent: "#2563EB",
          light: "#60A5FA",
          deep: "#1D4ED8",
        },
        gold: {
          deep: "#C9A730",
          DEFAULT: "#D4AF37",
          light: "#F0D060",
          soft: "#E8C84A",
        },
        emerald: {
          DEFAULT: "#10B981",
          deep: "#059669",
        },
        whatsapp: "#25D366",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #D4AF37 0%, #F0D060 50%, #D4AF37 100%)",
        "gradient-blue": "linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)",
        "gradient-navy": "linear-gradient(135deg, #123D91 0%, #0A1F44 100%)",
        "gradient-emerald": "linear-gradient(135deg, #10B981 0%, #059669 100%)",
        "gradient-mesh": "radial-gradient(at 20% 20%, rgba(37,99,235,0.25) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(212,175,55,0.20) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(16,185,129,0.12) 0px, transparent 50%)",
      },
      boxShadow: {
        premium: "0 20px 60px -15px rgba(10,31,68,0.25)",
        gold: "0 10px 40px -10px rgba(212,175,55,0.45)",
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 8px 30px rgba(0,0,0,0.12)",
      },
      borderRadius: {
        "4xl": "28px",
        "5xl": "32px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.05)" },
          "66%": { transform: "translate(-25px, 25px) scale(0.97)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
        blob: "blob 14s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
