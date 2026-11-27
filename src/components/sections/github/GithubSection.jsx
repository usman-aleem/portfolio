import { FiArrowUpRight } from "react-icons/fi";
import { GITHUB_USERNAME, SOCIAL_LINKS } from "../../../data/social";
import useGithub from "../../../hooks/useGithub";
import { Button, SectionHeading } from "../../ui";
import GithubStatTile from "./GithubStatTile";
import LanguageBar from "./LanguageBar";
import RepoCard from "./RepoCard";
import ContributionGraph from "./ContributionGraph";
import GithubFallback from "./GithubFallback";

// Live numbers and repos pulled from the GitHub API at page load.
const GithubSection = () => {
  const { status, user, repos } = useGithub(GITHUB_USERNAME);
  const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);

  return (
    <section id="github" className="scroll-mt-24 border-b border-white/[0.06] py-24">
      <SectionHeading
        eyebrow="Open source"
        title="Live on"
        muted="GitHub"
        subtitle="Real-time stats and my latest repositories, pulled straight from GitHub."
      />

      {status === "loading" && (
        <div className="mx-auto grid max-w-5xl animate-pulse grid-cols-2 gap-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-white/[0.04]" />
          ))}
        </div>
      )}

      {status === "error" && (
        <GithubFallback message="GitHub stats couldn't load right now — you can still browse everything directly on my profile." />
      )}

      {status === "ready" && (
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <GithubStatTile value={user.public_repos} label="Public repositories" />
            <GithubStatTile value={user.followers} label="Followers" />
            <GithubStatTile value={stars} label="Stars earned" />
            <GithubStatTile value={new Date().getFullYear() - new Date(user.created_at).getFullYear() + 1} label="Years on GitHub" />
          </div>

          <LanguageBar repos={repos} />

          {repos.length > 0 ? (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {repos.slice(0, 6).map((repo, i) => (
                <RepoCard key={repo.id} repo={repo} index={i} />
              ))}
            </div>
          ) : (
            <p className="mt-10 text-center text-sm text-haze">
              More public repositories are on the way — follow along on GitHub.
            </p>
          )}

          <ContributionGraph />

          <div className="mt-10 text-center">
            <Button href={SOCIAL_LINKS.github} external variant="ghost" icon={FiArrowUpRight}>
              View all on GitHub
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default GithubSection;
