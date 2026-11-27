import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { SOCIAL_LINKS } from "../../data/social";
import { PROFILE } from "../../data/profile";

// Builds the icon list from whatever contact details exist in /data.
export const getSocials = () =>
  [
    { href: SOCIAL_LINKS.linkedin, icon: FaLinkedin, label: "LinkedIn", hover: "hover:text-[#4C9AFF]" },
    { href: SOCIAL_LINKS.github, icon: FaGithub, label: "GitHub", hover: "hover:text-white" },
    PROFILE.phone && {
      href: `https://wa.me/${PROFILE.phone}`,
      icon: FaWhatsapp,
      label: "WhatsApp",
      hover: "hover:text-[#25D366]",
    },
    PROFILE.email && {
      href: `mailto:${PROFILE.email}`,
      icon: MdEmail,
      label: "Email",
      hover: "hover:text-brand-cyan",
    },
  ].filter(Boolean);

const SocialLinks = ({ className = "", onClick }) => (
  <div className={`flex items-center gap-5 text-lg text-haze ${className}`}>
    {getSocials().map(({ href, icon: Icon, label, hover }) => (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        onClick={onClick}
        className={`transition-all duration-300 hover:-translate-y-0.5 ${hover}`}
      >
        <Icon />
      </a>
    ))}
  </div>
);

export default SocialLinks;
