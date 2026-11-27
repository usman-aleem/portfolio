import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";
import { Tag } from "../../ui";
import ProjectLinks from "../projects/ProjectLinks";
import ShowcaseMetrics from "./ShowcaseMetrics";

const ShowcaseCopy = ({ project, reversed }) => (
  <motion.div
    initial={{ opacity: 0, x: reversed ? 40 : -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.7, ease: EASE }}
    className="w-full lg:w-[calc(50%-1.25rem)]"
  >
    <span className="font-mono text-[11px] uppercase tracking-widest text-brand-gold">{project.category}</span>
    <h3 className="mt-2 font-display text-3xl font-semibold text-snow sm:text-4xl">{project.title}</h3>
    <p className="mt-2 font-mono text-sm text-brand-cyan">{project.tagline}</p>
    <p className="mt-5 text-sm leading-relaxed text-mist">{project.description}</p>

    <div className="mt-6 flex flex-wrap gap-2">
      {[...project.stack, ...project.highlights].map((t) => (
        <Tag key={t}>{t}</Tag>
      ))}
    </div>

    <ShowcaseMetrics metrics={project.metrics} />

    <div className="mt-8">
      <ProjectLinks liveUrl={project.liveUrl} title={project.title} />
    </div>
  </motion.div>
);

export default ShowcaseCopy;
