import { motion } from "framer-motion";
import { STATS } from "../../../data/stats";
import { containerVariants, itemVariants } from "../../../lib/motion";
import { Counter, SpotlightCard } from "../../ui";

const HeroStats = () => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={containerVariants}
    className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 lg:mt-24"
  >
    {STATS.map((stat) => (
      <motion.div key={stat.label} variants={itemVariants}>
        <SpotlightCard className="px-4 py-5 text-center">
          <p className="gradient-text font-display text-3xl font-semibold sm:text-4xl">
            <Counter value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-1 text-xs text-haze">{stat.label}</p>
        </SpotlightCard>
      </motion.div>
    ))}
  </motion.div>
);

export default HeroStats;
