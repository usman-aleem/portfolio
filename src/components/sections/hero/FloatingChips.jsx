import { motion } from "framer-motion";
import { HERO_FLOAT_CHIPS } from "../../../data/hero";

const FloatingChips = () =>
  HERO_FLOAT_CHIPS.map((chip) => (
    <motion.div
      key={chip.label}
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: chip.delay }}
      className={`glass-panel absolute z-20 hidden rounded-2xl px-4 py-2.5 shadow-glow sm:block ${chip.position}`}
    >
      <p className="font-mono text-[11px] text-snow">{chip.label}</p>
    </motion.div>
  ));

export default FloatingChips;
