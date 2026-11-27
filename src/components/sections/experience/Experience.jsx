import { EXPERIENCES } from "../../../data/experience";
import { SectionHeading } from "../../ui";
import ExperienceCard from "./ExperienceCard";

// Stays hidden until you add entries in src/data/experience.js
const Experience = () => {
  if (EXPERIENCES.length === 0) return null;
  return (
    <section id="experience" className="scroll-mt-24 border-b border-white/[0.06] py-24">
      <SectionHeading eyebrow="Where I've worked" title="Experience" />
      <div className="mx-auto max-w-3xl space-y-6">
        {EXPERIENCES.map((item, i) => (
          <ExperienceCard key={`${item.role}-${item.company}`} item={item} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
