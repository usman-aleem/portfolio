import { motion } from "framer-motion";
import { PROFILE } from "../../data/profile";
import LoaderRing from "./LoaderRing";
import LoaderProgress from "./LoaderProgress";

// Full-screen intro. Slides away like a curtain when `exit` fires.
const Loader = () => (
  <motion.div
    className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden bg-ink-950"
    initial={{ y: 0 }}
    exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
  >
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute -top-20 right-0 h-[420px] w-[420px] rounded-full bg-brand-violet/20 blur-[130px]" />
      <div className="absolute -bottom-20 left-0 h-[420px] w-[420px] rounded-full bg-brand-cyan/15 blur-[130px]" />
    </div>

    <div className="relative flex flex-col items-center gap-8 px-4 text-center">
      <LoaderRing />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h1 className="font-display text-4xl font-semibold tracking-tight text-snow sm:text-5xl">
          {PROFILE.name}
        </h1>
        <p className="gradient-text mt-2 font-mono text-xs tracking-[0.3em] sm:text-sm">
          PORTFOLIO
        </p>
      </motion.div>

      <LoaderProgress />
    </div>
  </motion.div>
);

export default Loader;
