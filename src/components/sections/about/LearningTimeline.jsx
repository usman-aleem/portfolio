import { motion } from "framer-motion";
import { LEARNING_PATH } from "../../../data/about";
import { viewportOnce } from "../../../lib/motion";
import TimelineItem from "./TimelineItem";

const LearningTimeline = () => (
  <div className="lg:pl-6">
    <p className="eyebrow mb-8">My learning path</p>
    <div className="relative space-y-10 border-l border-white/[0.08] pl-8">
      {/* line that draws down as the section scrolls into view */}
      <motion.span
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.4, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute -left-px top-0 h-full w-px bg-gradient-to-b from-brand-violet via-brand-cyan to-transparent"
      />
      {LEARNING_PATH.map((step, i) => (
        <TimelineItem key={step.title} step={step} index={i} />
      ))}
    </div>
  </div>
);

export default LearningTimeline;
