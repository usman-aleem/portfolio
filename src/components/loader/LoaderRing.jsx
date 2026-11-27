import { motion } from "framer-motion";
import { PROFILE } from "../../data/profile";

// Gradient ring that draws itself around the monogram.
const LoaderRing = () => (
  <div className="relative flex h-28 w-28 items-center justify-center">
    <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
      <defs>
        <linearGradient id="loader-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8B7CFF" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2" />
      <motion.circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="url(#loader-grad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.9, ease: [0.76, 0, 0.24, 1] }}
      />
    </svg>
    <motion.span
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="gradient-text font-display text-3xl font-bold"
    >
      {PROFILE.monogram}
    </motion.span>
  </div>
);

export default LoaderRing;
