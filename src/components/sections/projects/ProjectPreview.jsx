import { useState } from "react";
import { BrowserFrame } from "../../ui";
import { screenshotUrl } from "../../../lib/screenshot";
import ProjectMock from "./ProjectMock";

// Shows the animated mock instantly, then fades the real screenshot in on top.
// If the screenshot can't load, the mock simply stays — the card never looks broken.
const ProjectPreview = ({ project }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = project.image || screenshotUrl(project.liveUrl);

  return (
    <BrowserFrame
      url={project.displayUrl}
      className="transition-transform duration-500 group-hover:scale-[1.02]"
    >
      <div className="relative">
        <ProjectMock accent={project.accent} widgets={project.widgets} title={project.title} />
        {!failed && (
          <img
            src={src}
            alt={`${project.title} screenshot`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}
      </div>
    </BrowserFrame>
  );
};

export default ProjectPreview;
