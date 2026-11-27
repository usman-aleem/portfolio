import { PROFILE } from "../../data/profile";

const Logo = () => (
  <a href="#home" className="group flex items-center gap-2.5" aria-label={`${PROFILE.name} — home`}>
    <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-ink-800 ring-1 ring-white/10 transition-all group-hover:ring-brand-cyan/60">
      <span className="gradient-text font-display text-sm font-bold">{PROFILE.monogram}</span>
      <span className="absolute inset-0 rounded-lg bg-brand-gradient opacity-0 blur-md transition-opacity group-hover:opacity-30" />
    </span>
    <span className="hidden sm:block font-mono text-xs tracking-widest text-mist transition-colors group-hover:text-snow">
      {PROFILE.handle.toUpperCase()}
    </span>
  </a>
);

export default Logo;
