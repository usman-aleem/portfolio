// Shared framer-motion variants so every section animates consistently.
export const EASE = [0.22, 1, 0.36, 1];

export const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const viewportOnce = { once: true, margin: "-70px" };
