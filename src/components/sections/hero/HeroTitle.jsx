import { motion } from "framer-motion";
import { PROFILE } from "../../../data/profile";
import { itemVariants } from "../../../lib/motion";

const HeroTitle = () => (
  <motion.h1
    variants={itemVariants}
    className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-snow sm:text-6xl lg:text-7xl"
  >
    Hi, I&apos;m
    <br />
    <span className="gradient-text-animated">{PROFILE.name}</span>
    <span className="text-brand-gold">.</span>
  </motion.h1>
);

export default HeroTitle;
