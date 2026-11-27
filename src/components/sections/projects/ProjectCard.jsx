import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";
import { SpotlightCard, Tag } from "../../ui";
import ProjectPreview from "./ProjectPreview";
import ProjectLinks from "./ProjectLinks";

const ProjectCard = ({ project, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.7, delay: (index % 2) * 0.12, ease: EASE }}
    className="group"
  >
    <SpotlightCard className="h-full p-4 sm:p-5">
      <ProjectPreview project={project} />

      <div className="px-1 pb-1 pt-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-brand-gold">
            {project.category}
          </span>
          <span className="font-mono text-xs text-haze">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-2 font-display text-2xl font-semibold text-snow">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-brand-cyan">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.highlights.map((h) => (
            <Tag key={h}>{h}</Tag>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <ProjectLinks liveUrl={project.liveUrl} title={project.title} />
          <span className="font-mono text-[11px] text-haze">{project.stack.join(" · ")}</span>
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

export default ProjectCard;
