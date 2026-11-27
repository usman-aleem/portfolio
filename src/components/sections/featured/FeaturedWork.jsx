import { PROJECTS } from "../../../data/projects";
import { SectionHeading } from "../../ui";
import ShowcaseCard from "./ShowcaseCard";

const FEATURED = PROJECTS.filter((p) => p.featured);

const FeaturedWork = () => {
  if (FEATURED.length === 0) return null;
  return (
    <section id="work" className="scroll-mt-24 border-b border-white/[0.06] py-24">
      <SectionHeading
        eyebrow="Case studies"
        title="Featured"
        muted="Work"
        subtitle="The projects I'm proudest of — live, deployed and ready to explore."
      />
      <div className="space-y-8">
        {FEATURED.map((project, i) => (
          <ShowcaseCard key={project.id} project={project} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
