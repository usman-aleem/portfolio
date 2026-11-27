import { useState } from "react";
import { HERO_TABS } from "../../../data/hero";
import useLineReveal from "../../../hooks/useLineReveal";
import HeroCodeLine from "./HeroCodeLine";

// Typed code with a Dart / Python file switcher.
const CodeContent = () => {
  const [activeKey, setActiveKey] = useState(HERO_TABS[0].key);
  const tab = HERO_TABS.find((t) => t.key === activeKey);
  const visibleCount = useLineReveal(tab.lines.length, { resetKey: activeKey });

  return (
    <>
      <div className="flex gap-1.5">
        {HERO_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setActiveKey(t.key)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] transition-colors ${
              activeKey === t.key
                ? "border-brand-cyan/50 bg-brand-cyan/10 text-brand-cyan"
                : "border-white/10 text-haze hover:text-mist"
            }`}
          >
            {t.file}
          </button>
        ))}
      </div>

      <div className="mt-4 flex-1 font-mono text-[11px] leading-loose sm:text-sm">
        {tab.lines.map((tokens, i) => (
          <div key={`${activeKey}-${i}`} className="flex gap-4">
            <span className="w-4 select-none text-right text-haze/50">{i + 1}</span>
            <HeroCodeLine tokens={tokens} visible={i < visibleCount} />
          </div>
        ))}
        <span
          className="ml-8 mt-1 inline-block h-4 w-2 animate-blink bg-brand-cyan"
          style={{ opacity: visibleCount >= tab.lines.length ? 1 : 0 }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[10px] text-haze">
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-brand-mint" /> running
        </span>
        <span>{tab.key === "dart" ? "Dart" : "Python"} · UTF-8</span>
      </div>
    </>
  );
};

export default CodeContent;
