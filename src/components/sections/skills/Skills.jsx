import { SKILL_GROUPS } from "../../../data/skills";
import { SectionHeading } from "../../ui";
import SkillGroup from "./SkillGroup";
import TechMarquee from "./TechMarquee";

const Skills = () => (
  <section id="skills" className="scroll-mt-24 border-b border-white/[0.06] py-24">
    <SectionHeading
      eyebrow="The toolkit"
      title="Tech"
      muted="Stack"
      subtitle="The languages and tools I use to take an idea from a blank screen to something people can use."
    />
    <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {SKILL_GROUPS.map((group, i) => (
        <SkillGroup key={group.group} group={group} index={i} />
      ))}
    </div>
    <TechMarquee />
  </section>
);

export default Skills;
