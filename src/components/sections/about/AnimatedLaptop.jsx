import { motion } from "framer-motion";
import { LAPTOP_FILE, LAPTOP_LINES } from "../../../data/laptop";
import useLineReveal from "../../../hooks/useLineReveal";
import HeroCodeLine from "../hero/HeroCodeLine";

// Floating laptop that types out a small "about" object, line by line.
const AnimatedLaptop = () => {
  const visibleCount = useLineReveal(LAPTOP_LINES.length, { step: 480, pause: 2600 });

  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto w-full max-w-sm"
    >
      <div className="absolute -inset-6 rounded-[32px] bg-brand-gradient opacity-20 blur-2xl" />
      <div className="relative">
        <div className="glass-panel relative rounded-t-2xl rounded-b-md border-b-0 p-3 shadow-glow">
          <div className="mb-2 flex justify-center">
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          </div>
          <div className="aspect-[16/11] rounded-lg border border-white/[0.07] bg-black/50 p-4">
            <div className="mb-3 flex items-center gap-1.5 border-b border-white/[0.07] pb-3">
              <span className="h-2 w-2 rounded-full bg-red-500/60" />
              <span className="h-2 w-2 rounded-full bg-amber-400/60" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
              <span className="ml-2 font-mono text-[10px] text-haze">{LAPTOP_FILE}</span>
            </div>
            <div className="font-mono text-[10px] leading-relaxed sm:text-[11px]">
              {LAPTOP_LINES.map((tokens, i) => (
                <HeroCodeLine key={i} tokens={tokens} visible={i < visibleCount} />
              ))}
              <span
                className="inline-block h-3 w-1.5 animate-blink bg-brand-cyan"
                style={{ opacity: visibleCount >= LAPTOP_LINES.length ? 1 : 0 }}
              />
            </div>
          </div>
        </div>
        <div
          className="mx-auto h-3 rounded-b-xl border border-t-0 border-white/[0.07] bg-gradient-to-b from-ink-700 to-ink-900"
          style={{ width: "108%", marginLeft: "-4%", clipPath: "polygon(3% 0, 97% 0, 100% 100%, 0 100%)" }}
        />
        <div className="mx-auto h-1 w-1/5 rounded-b-md bg-white/[0.06]" />
      </div>
    </motion.div>
  );
};

export default AnimatedLaptop;
