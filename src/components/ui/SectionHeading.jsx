import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, muted, subtitle }) => (
  <Reveal className="text-center mb-16">
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="section-heading mt-3">
      {title} {muted && <span className="text-haze">{muted}</span>}
    </h2>
    {subtitle && (
      <p className="mt-4 text-sm sm:text-base text-mist max-w-xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
    <div className="mx-auto mt-6 h-px w-24 bg-brand-gradient opacity-60" />
  </Reveal>
);

export default SectionHeading;
