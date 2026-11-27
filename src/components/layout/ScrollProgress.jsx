import { motion, useScroll, useSpring } from "framer-motion";

// Thin gradient bar at the very top that fills as you scroll.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-brand-gradient-warm"
    />
  );
};

export default ScrollProgress;
