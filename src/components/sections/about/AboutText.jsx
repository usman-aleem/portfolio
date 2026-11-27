import { ABOUT_PARAGRAPHS } from "../../../data/about";
import { PROFILE } from "../../../data/profile";
import { FiMapPin } from "react-icons/fi";
import { Reveal, SpotlightCard } from "../../ui";
import ProfileAvatar from "./ProfileAvatar";

const AboutText = () => (
  <Reveal x={-50} y={0}>
    <SpotlightCard className="p-7 sm:p-8">
      <div className="mb-6 flex items-center gap-4">
        <ProfileAvatar />
        <div>
          <h3 className="font-display text-xl font-semibold text-snow">{PROFILE.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-haze">
            <FiMapPin className="text-brand-cyan" /> {PROFILE.location}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-sm leading-relaxed text-mist">
        {ABOUT_PARAGRAPHS.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
    </SpotlightCard>
  </Reveal>
);

export default AboutText;
