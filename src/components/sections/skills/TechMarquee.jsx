import { SKILL_GROUPS } from "../../../data/skills";
import { TECH_ICONS } from "../../../lib/techIcons";

const ALL = SKILL_GROUPS.flatMap((g) => g.items);

// Infinite scrolling strip of every technology (list is doubled for a seamless loop).
const TechMarquee = () => (
  <div
    className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    aria-hidden="true"
  >
    <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
      {[...ALL, ...ALL].map((item, i) => {
        const entry = TECH_ICONS[item.icon];
        const Icon = entry?.Icon;
        return (
          <div
            key={`${item.name}-${i}`}
            className="flex items-center gap-2.5 rounded-full border border-white/[0.07] bg-white/[0.03] px-5 py-2.5"
          >
            {Icon && <Icon style={{ color: entry.color }} />}
            <span className="whitespace-nowrap font-mono text-xs text-mist">{item.name}</span>
          </div>
        );
      })}
    </div>
  </div>
);

export default TechMarquee;
