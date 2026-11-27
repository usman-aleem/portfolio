import { EDUCATION } from "../../../data/education";
import { SectionHeading } from "../../ui";
import EducationCard from "./EducationCard";

const Education = () => {
  if (EDUCATION.length === 0) return null;
  return (
    <section id="education" className="scroll-mt-24 border-b border-white/[0.06] py-24">
      <SectionHeading eyebrow="Academics" title="Education" />
      <div className="mx-auto max-w-3xl space-y-6">
        {EDUCATION.map((edu, i) => (
          <EducationCard key={edu.degree} edu={edu} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Education;
