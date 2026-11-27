import { SERVICES } from "../../../data/services";
import { SectionHeading } from "../../ui";
import ServiceCard from "./ServiceCard";

const Services = () => (
  <section id="services" className="scroll-mt-24 border-b border-white/[0.06] py-24">
    <SectionHeading eyebrow="What I do" title="Services" muted="& Focus" />
    <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
      {SERVICES.map((service, i) => (
        <ServiceCard key={service.title} service={service} index={i} />
      ))}
    </div>
  </section>
);

export default Services;
