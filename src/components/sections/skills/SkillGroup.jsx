import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";
import { SpotlightCard } from "../../ui";
import SkillChip from "./SkillChip";

const SkillGroup = ({ group, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.6, delay: index * 0.09, ease: EASE }}
  >
    <SpotlightCard className="h-full p-5">
      <h3 className="font-display text-base font-semibold text-snow">{group.group}</h3>
      <p className="mt-1 text-xs text-haze">{group.blurb}</p>

      <div className="mt-4 h-px w-full overflow-hidden bg-white/[0.06]">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: index * 0.09 + 0.2 }}
          style={{ transformOrigin: "left" }}
          className="h-full w-full bg-brand-gradient"
        />
      </div>

      <ul className="mt-4 space-y-2">
        {group.items.map((item) => (
          <SkillChip key={item.name} {...item} />
        ))}
      </ul>
    </SpotlightCard>
  </motion.div>
);

export default SkillGroup;
