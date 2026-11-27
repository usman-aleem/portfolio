import { motion } from "framer-motion";
import { itemVariants } from "../../../lib/motion";
import ParticleField from "./ParticleField";
import HeroPanel from "./HeroPanel";
import FloatingChips from "./FloatingChips";

const HeroVisual = () => (
  <div className="flex w-full justify-center">
    <motion.div
      variants={itemVariants}
      className="relative aspect-[4/5] w-full max-w-md sm:aspect-square"
    >
      <ParticleField />
      <HeroPanel />
      <FloatingChips />
    </motion.div>
  </div>
);

export default HeroVisual;
