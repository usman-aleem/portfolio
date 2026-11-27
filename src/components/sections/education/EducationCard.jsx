import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";
import { SpotlightCard, Tag } from "../../ui";

const EducationCard = ({ edu, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
  >
    <SpotlightCard className="p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold text-snow">{edu.degree}</h3>
          {edu.institution && (
            <p className="mt-1 text-sm font-medium text-brand-cyan">{edu.institution}</p>
          )}
        </div>
        <span className="rounded-full border border-white/[0.1] px-3 py-1 font-mono text-xs text-brand-gold">
          {edu.duration}
        </span>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-mist">{edu.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {edu.topics.map((topic) => (
          <Tag key={topic}>{topic}</Tag>
        ))}
      </div>
    </SpotlightCard>
  </motion.div>
);

export default EducationCard;
