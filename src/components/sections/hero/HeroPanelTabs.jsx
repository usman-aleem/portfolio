import { HERO_PANELS } from "../../../data/hero";

const HeroPanelTabs = ({ active, onChange }) => (
  <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3">
    <div className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
    </div>
    <div className="flex gap-1.5" role="tablist">
      {HERO_PANELS.map((p) => (
        <button
          key={p.key}
          type="button"
          role="tab"
          aria-selected={active === p.key}
          onClick={() => onChange(p.key)}
          className={`rounded-full border px-3 py-1 font-mono text-[10px] transition-colors duration-200 ${
            active === p.key
              ? "border-brand-cyan/50 bg-brand-cyan/10 text-brand-cyan"
              : "border-white/10 text-haze hover:text-mist"
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  </div>
);

export default HeroPanelTabs;
