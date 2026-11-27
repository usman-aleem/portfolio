import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";
import ProjectPreview from "../projects/ProjectPreview";
import ShowcaseFeatures from "./ShowcaseFeatures";

const ShowcasePreview = ({ project, reversed }) => (
  <motion.div
    initial={{ opacity: 0, x: reversed ? -40 : 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.7, ease: EASE }}
    className="group w-full lg:w-[calc(50%-1.25rem)]"
  >
    <ProjectPreview project={project} />
    <ShowcaseFeatures features={project.features} />
  </motion.div>
);

export default ShowcasePreview;
