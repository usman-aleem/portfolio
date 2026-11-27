import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";

const TimelineItem = ({ step, index }) => (
  <motion.div
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
    className="relative"
  >
    <span className="absolute -left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-brand-cyan/70 bg-ink-950">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
    </span>
    <p className="mb-1 font-mono text-xs text-brand-gold">
      {String(index + 1).padStart(2, "0")}
    </p>
    <h3 className="text-lg font-semibold text-snow">{step.title}</h3>
    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-mist">{step.detail}</p>
  </motion.div>
);

export default TimelineItem;
