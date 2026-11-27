import { motion } from "framer-motion";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import { PROFILE } from "../../../data/profile";
import { itemVariants } from "../../../lib/motion";
import { Button } from "../../ui";

const HeroActions = () => (
  <motion.div
    variants={itemVariants}
    className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start"
  >
    <Button href="#projects" variant="primary" icon={FiArrowUpRight}>
      View My Work
    </Button>
    {PROFILE.resumeUrl && (
      <Button href={PROFILE.resumeUrl} variant="ghost" download icon={FiDownload}>
        Download CV
      </Button>
    )}
    <Button href="#contact" variant="ghost">
      Hire Me
    </Button>
  </motion.div>
);

export default HeroActions;
