import { useState } from "react";
import { GITHUB_USERNAME } from "../../../data/social";
import { Reveal } from "../../ui";

// Contribution heat-map image; hides itself if it can't load.
const ContributionGraph = () => {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <Reveal className="mt-8">
      <p className="eyebrow mb-3">Contribution activity</p>
      <div className="overflow-x-auto rounded-2xl bg-snow/95 p-4">
        <img
          src={`https://ghchart.rshah.org/7C6CFF/${GITHUB_USERNAME}`}
          alt={`${GITHUB_USERNAME} GitHub contribution graph`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="mx-auto min-w-[640px]"
        />
      </div>
    </Reveal>
  );
};

export default ContributionGraph;
