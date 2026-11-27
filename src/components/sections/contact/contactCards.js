import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { PROFILE } from "../../../data/profile";
import { SOCIAL_LINKS } from "../../../data/social";

// Only cards with real data are shown (empty email/phone are skipped).
export const getContactCards = () =>
  [
    PROFILE.phone && {
      icon: FaWhatsapp,
      iconClass: "text-[#25D366]",
      title: "WhatsApp",
      subtitle: PROFILE.phoneDisplay,
      body: "Fastest way to reach me for quick questions and project chats.",
      cta: "Send Message",
      href: `https://wa.me/${PROFILE.phone}?text=${encodeURIComponent(
        "Hi Usman, I saw your portfolio and would like to talk about a project.",
      )}`,
      ctaClass: "bg-[#25D366] text-ink-950 hover:bg-[#3CE37B]",
    },
    PROFILE.email && {
      icon: MdEmail,
      iconClass: "text-brand-cyan",
      title: "Email",
      subtitle: PROFILE.email,
      body: "Best for detailed briefs, proposals and opportunities.",
      cta: "Write an Email",
      href: `mailto:${PROFILE.email}`,
      ctaClass: "bg-brand-gradient text-ink-950",
    },
    {
      icon: FaLinkedin,
      iconClass: "text-[#4C9AFF]",
      title: "LinkedIn",
      subtitle: "Let's connect",
      body: "See my professional profile and send a connection request.",
      cta: "View Profile",
      href: SOCIAL_LINKS.linkedin,
      ctaClass: "bg-white/[0.05] text-snow border border-white/10 hover:bg-white/[0.1]",
    },
    {
      icon: FaGithub,
      iconClass: "text-snow",
      title: "GitHub",
      subtitle: "Review my code",
      body: "Browse my repositories, experiments and commit history.",
      cta: "Explore GitHub",
      href: SOCIAL_LINKS.github,
      ctaClass: "bg-white/[0.05] text-snow border border-white/10 hover:bg-white/[0.1]",
    },
  ].filter(Boolean);
