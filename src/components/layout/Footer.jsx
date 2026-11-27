import { PROFILE } from "../../data/profile";
import SocialLinks from "./SocialLinks";

const Footer = () => (
  <footer className="border-t border-white/[0.07] px-6 py-10">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
      <div>
        <p className="font-display text-base font-semibold text-snow">{PROFILE.name}</p>
        <p className="mt-1 text-xs text-haze">{PROFILE.location}</p>
      </div>

      <SocialLinks />

      <p className="font-mono text-[11px] text-haze">
        © {new Date().getFullYear()} {PROFILE.handle} · Built with React
      </p>
    </div>
  </footer>
);

export default Footer;
