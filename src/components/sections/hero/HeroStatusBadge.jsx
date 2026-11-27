import { motion } from "framer-motion";
import { PROFILE } from "../../../data/profile";
import { itemVariants } from "../../../lib/motion";

const HeroStatusBadge = () => (
  <motion.span
    variants={itemVariants}
    className="eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 backdrop-blur"
  >
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-mint/70" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-mint" />
    </span>
    {PROFILE.status}
  </motion.span>
);

export default HeroStatusBadge;
