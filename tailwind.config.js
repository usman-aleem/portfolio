/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep midnight surfaces
        ink: {
          950: "#05060C",
          900: "#090B14",
          850: "#0D1019",
          800: "#121624",
          700: "#1B2033",
          600: "#2A3048",
        },
        // Brand: electric violet -> cyan, with a warm gold accent for contrast
        brand: {
          violet: "#8B7CFF",
          indigo: "#6366F1",
          cyan: "#22D3EE",
          mint: "#34F5C5",
          gold: "#FFC86B",
          rose: "#FF7AA8",
        },
        // Text
        snow: "#F5F7FF",
        mist: "#A3ACC4",
        haze: "#6B7390",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #8B7CFF 0%, #22D3EE 100%)",
        "brand-gradient-warm": "linear-gradient(135deg, #8B7CFF 0%, #FF7AA8 55%, #FFC86B 100%)",
        "dot-pattern": "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      backgroundSize: { dots: "24px 24px", grid: "56px 56px" },
      boxShadow: {
        glow: "0 0 60px rgba(139,124,255,0.18)",
        "glow-cyan": "0 0 60px rgba(34,211,238,0.16)",
        "glow-gold": "0 0 40px rgba(255,200,107,0.18)",
        soft: "0 20px 60px -20px rgba(0,0,0,0.6)",
      },
      keyframes: {
        blink: { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.15 } },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "33%": { transform: "translate3d(40px,-30px,0) scale(1.08)" },
          "66%": { transform: "translate3d(-30px,30px,0) scale(0.95)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        spinSlow: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        blink: "blink 1.2s step-start infinite",
        marquee: "marquee 34s linear infinite",
        float: "float 6s ease-in-out infinite",
        aurora: "aurora 18s ease-in-out infinite",
        shimmer: "shimmer 5s linear infinite",
        "spin-slow": "spinSlow 24s linear infinite",
      },
    },
  },
  plugins: [],
};
