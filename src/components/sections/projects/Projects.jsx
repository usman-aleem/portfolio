import { PROJECTS } from "../../../data/projects";
import { SectionHeading } from "../../ui";
import ProjectCard from "./ProjectCard";

const MORE = PROJECTS.filter((p) => !p.featured);

const Projects = () => {
  if (MORE.length === 0) return null;
  return (
  <section id="projects" className="scroll-mt-24 border-b border-white/[0.06] py-24">
    <SectionHeading
      eyebrow="Selected work"
      title="More"
      muted="Projects"
      subtitle="More live, deployed projects you can open and try right now."
    />
    <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
      {MORE.map((project, i) => (
        <ProjectCard key={project.id} project={project} index={i} />
      ))}
    </div>
  </section>
  );
};

export default Projects;
