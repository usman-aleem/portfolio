import { motion } from "framer-motion";
import { FiStar, FiGitBranch, FiArrowUpRight } from "react-icons/fi";
import { languageColor } from "../../../lib/languageColors";
import { timeAgo } from "../../../lib/time";
import { EASE, viewportOnce } from "../../../lib/motion";
import { SpotlightCard } from "../../ui";

const RepoCard = ({ repo, index }) => (
  <motion.a
    href={repo.html_url}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={viewportOnce}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
    className="group block"
  >
    <SpotlightCard className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="break-all font-display text-base font-semibold text-snow">{repo.name}</h3>
        <FiArrowUpRight className="shrink-0 text-haze transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-cyan" />
      </div>
      <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-mist">
        {repo.description || "No description yet."}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-haze">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: languageColor(repo.language) }} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1"><FiStar /> {repo.stargazers_count}</span>
        <span className="flex items-center gap-1"><FiGitBranch /> {repo.forks_count}</span>
        <span className="ml-auto">{timeAgo(repo.pushed_at)}</span>
      </div>
    </SpotlightCard>
  </motion.a>
);

export default RepoCard;
