// Fake browser window chrome with an address bar. Used for project previews.
const BrowserFrame = ({ url, children, className = "" }) => (
  <div
    className={`rounded-2xl border border-white/[0.08] bg-ink-900 overflow-hidden shadow-soft ${className}`}
  >
    <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-ink-850 px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/50" />
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/50" />
      <span className="ml-3 flex-1 truncate rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-haze">
        {url}
      </span>
    </div>
    {children}
  </div>
);

export default BrowserFrame;
