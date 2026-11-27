import { TECH_ICONS } from "../../../lib/techIcons";

const SkillChip = ({ name, icon }) => {
  const entry = TECH_ICONS[icon];
  const Icon = entry?.Icon;
  return (
    <li className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05] hover:translate-x-1">
      {Icon && <Icon className="text-lg" style={{ color: entry.color }} />}
      <span className="font-mono text-xs text-snow/90">{name}</span>
    </li>
  );
};

export default SkillChip;
