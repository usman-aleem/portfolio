// Fixed ambient backdrop: dot grid, drifting aurora blobs, film grain.
const Background = () => (
  <div className="fixed inset-0 -z-10 h-full w-full pointer-events-none overflow-hidden" aria-hidden="true">
    <div className="absolute inset-0 bg-dot-pattern bg-dots" />
    <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-brand-violet/20 blur-[140px] animate-aurora" />
    <div className="absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-brand-cyan/15 blur-[140px] animate-aurora [animation-delay:-6s]" />
    <div className="absolute -bottom-40 left-1/4 h-[420px] w-[420px] rounded-full bg-brand-rose/10 blur-[150px] animate-aurora [animation-delay:-12s]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,6,12,0.8)_100%)]" />
    <div className="absolute inset-0 noise-overlay" />
  </div>
);

export default Background;
