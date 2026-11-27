import { SectionHeading } from "../../ui";
import AnimatedLaptop from "./AnimatedLaptop";
import AboutText from "./AboutText";
import LearningTimeline from "./LearningTimeline";

const About = () => (
  <section id="about" className="scroll-mt-24 border-b border-white/[0.06] py-24">
    <SectionHeading eyebrow="Background" title="About" muted="Me" />
    <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-10">
        <AnimatedLaptop />
        <AboutText />
      </div>
      <LearningTimeline />
    </div>
  </section>
);

export default About;
