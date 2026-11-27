import { motion } from "framer-motion";
import { containerVariants } from "../../../lib/motion";
import HeroCopy from "./HeroCopy";
import HeroVisual from "./HeroVisual";
import HeroStats from "./HeroStats";

const Hero = () => (
  <section
    id="home"
    className="relative overflow-hidden border-b border-white/[0.06] pb-20 pt-32 lg:pb-28 lg:pt-44"
  >
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid items-center gap-y-14 lg:grid-cols-2 lg:gap-x-10"
    >
      <HeroCopy />
      <HeroVisual />
    </motion.div>

    <HeroStats />
  </section>
);

export default Hero;
