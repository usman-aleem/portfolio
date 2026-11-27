import ShowcaseCopy from "./ShowcaseCopy";
import ShowcasePreview from "./ShowcasePreview";

const ShowcaseCard = ({ project, reversed }) => (
  <div className="glass-panel mx-auto max-w-6xl rounded-3xl p-6 shadow-glow sm:p-10 lg:p-12">
    <div className={`flex flex-wrap gap-10 ${reversed ? "lg:flex-row-reverse" : ""}`}>
      <ShowcaseCopy project={project} reversed={reversed} />
      <ShowcasePreview project={project} reversed={reversed} />
    </div>
  </div>
);

export default ShowcaseCard;
