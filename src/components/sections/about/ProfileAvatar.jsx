import { PROFILE } from "../../../data/profile";

// Real photo if PROFILE.photo is set, otherwise the glowing monogram.
const ProfileAvatar = () => (
  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-ink-800 ring-1 ring-white/10">
    {PROFILE.photo ? (
      <img src={PROFILE.photo} alt={PROFILE.name} className="h-full w-full object-cover" />
    ) : (
      <>
        <span className="gradient-text font-display text-3xl font-bold">{PROFILE.monogram}</span>
        <span className="absolute inset-0 bg-brand-gradient opacity-20 blur-xl" />
      </>
    )}
  </div>
);

export default ProfileAvatar;
