import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../lib/motion";

// Fades + slides its children in when they scroll into view.
const Reveal = ({ children, delay = 0, x = 0, y = 28, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

export default Reveal;
