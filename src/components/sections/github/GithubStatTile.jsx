import { Counter, SpotlightCard } from "../../ui";

const GithubStatTile = ({ value, label }) => (
  <SpotlightCard className="px-4 py-5 text-center">
    <p className="gradient-text font-display text-3xl font-semibold">
      <Counter value={value} />
    </p>
    <p className="mt-1 text-xs text-haze">{label}</p>
  </SpotlightCard>
);

export default GithubStatTile;
