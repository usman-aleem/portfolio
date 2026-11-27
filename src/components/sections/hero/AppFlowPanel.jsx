import { HERO_FLOW } from "../../../data/hero";

// Request travelling Client -> Backend -> GenAI -> Response.
const AppFlowPanel = () => (
  <>
    <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
      <span className="font-mono text-xs text-haze">flutter → python → genai</span>
      <span className="flex items-center gap-1.5 font-mono text-[11px] text-brand-cyan">
        <span className="h-1.5 w-1.5 animate-blink rounded-full bg-brand-cyan" /> LIVE
      </span>
    </div>

    <svg viewBox="0 0 440 300" className="mt-4 w-full flex-1" role="img" aria-label="Request flow diagram">
      <path d={HERO_FLOW.path} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="none" />
      <circle r="4.5" className="request-pulse" />
      {HERO_FLOW.nodes.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={n.w} height="48" rx="10" className="flow-node" />
          <text x={n.x + n.w / 2} y={n.y + 21} textAnchor="middle" className="flow-label">{n.label}</text>
          <text x={n.x + n.w / 2} y={n.y + 36} textAnchor="middle" className="flow-sub">{n.sub}</text>
        </g>
      ))}
    </svg>

    <div className="mt-4 flex gap-2">
      {HERO_FLOW.chips.map((c) => (
        <div key={c.l} className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.03] py-2 text-center font-mono">
          <p className="text-sm text-snow">{c.v}</p>
          <p className="mt-0.5 text-[9px] text-haze">{c.l}</p>
        </div>
      ))}
    </div>
  </>
);

export default AppFlowPanel;
