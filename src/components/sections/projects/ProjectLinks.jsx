import { FiArrowUpRight } from "react-icons/fi";

const ProjectLinks = ({ liveUrl, title }) => (
  <a
    href={liveUrl}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Open ${title} live`}
    className="group/link inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-ink-950 transition-all duration-300 hover:shadow-glow-cyan active:scale-95"
  >
    Live Demo
    <FiArrowUpRight className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
  </a>
);

export default ProjectLinks;
