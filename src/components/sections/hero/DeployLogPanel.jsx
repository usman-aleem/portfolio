import { HERO_DEPLOY_LINES } from "../../../data/hero";
import { PROFILE } from "../../../data/profile";
import useLineReveal from "../../../hooks/useLineReveal";

const DeployLogPanel = () => {
  const visibleCount = useLineReveal(HERO_DEPLOY_LINES.length, { step: 600, pause: 2400 });
  return (
    <>
      <div className="border-b border-white/[0.07] pb-3 font-mono text-[11px] text-haze">
        {PROFILE.firstName.toLowerCase()}@deploy ~ %
      </div>
      <div className="mt-4 flex-1 font-mono text-xs leading-loose">
        {HERO_DEPLOY_LINES.map((line, i) => (
          <div
            key={line.text}
            className="transition-all duration-500"
            style={{ opacity: i < visibleCount ? 1 : 0, transform: i < visibleCount ? "none" : "translateY(6px)" }}
          >
            {line.prefix && <span className="text-brand-violet">{line.prefix} </span>}
            {line.ok && <span className="text-brand-mint">✓ </span>}
            <span className={line.ok ? "text-snow" : "text-mist"}>{line.text}</span>
          </div>
        ))}
        <span
          className="inline-block h-3.5 w-1.5 animate-blink bg-brand-cyan"
          style={{ opacity: visibleCount >= HERO_DEPLOY_LINES.length ? 1 : 0 }}
        />
      </div>
    </>
  );
};

export default DeployLogPanel;
