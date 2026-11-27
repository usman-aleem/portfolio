import { motion } from "framer-motion";
import { PROFILE } from "../../../data/profile";
import { itemVariants } from "../../../lib/motion";
import HeroStatusBadge from "./HeroStatusBadge";
import HeroTitle from "./HeroTitle";
import TypingRole from "./TypingRole";
import HeroActions from "./HeroActions";

const HeroCopy = () => (
  <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
    <HeroStatusBadge />
    <HeroTitle />
    <motion.div variants={itemVariants}>
      <TypingRole />
    </motion.div>
    <motion.p
      variants={itemVariants}
      className="mt-6 max-w-lg text-base font-light leading-relaxed text-mist"
    >
      {PROFILE.tagline}
    </motion.p>
    <HeroActions />
  </div>
);

export default HeroCopy;
