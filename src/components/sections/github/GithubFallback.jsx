import { FaGithub } from "react-icons/fa6";
import { SOCIAL_LINKS } from "../../../data/social";
import { Button, SpotlightCard } from "../../ui";

const GithubFallback = ({ message }) => (
  <SpotlightCard className="mx-auto max-w-xl p-8 text-center">
    <FaGithub className="mx-auto text-4xl text-snow" />
    <p className="mt-4 text-sm text-mist">{message}</p>
    <div className="mt-6">
      <Button href={SOCIAL_LINKS.github} external variant="primary">
        Open my GitHub
      </Button>
    </div>
  </SpotlightCard>
);

export default GithubFallback;
