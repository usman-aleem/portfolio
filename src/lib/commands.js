import { NAV_LINKS } from "../data/navigation";
import { SOCIAL_LINKS } from "../data/social";
import { PROFILE } from "../data/profile";
import { PROJECTS } from "../data/projects";

// Everything the Ctrl+K palette can do. Entries with missing data are skipped.
export const buildCommands = () =>
  [
    ...NAV_LINKS.map((l) => ({ id: l.href, label: `Go to ${l.label}`, hint: "Section", type: "scroll", target: l.href })),
    ...PROJECTS.map((p) => ({ id: p.id, label: `Open ${p.title}`, hint: "Live project", type: "link", target: p.liveUrl })),
    { id: "github", label: "Open GitHub", hint: "Link", type: "link", target: SOCIAL_LINKS.github },
    { id: "linkedin", label: "Open LinkedIn", hint: "Link", type: "link", target: SOCIAL_LINKS.linkedin },
    PROFILE.phone && { id: "whatsapp", label: "Message on WhatsApp", hint: "Contact", type: "link", target: `https://wa.me/${PROFILE.phone}` },
    PROFILE.email && { id: "email", label: "Send an email", hint: "Contact", type: "mail", target: `mailto:${PROFILE.email}` },
    PROFILE.resumeUrl && { id: "resume", label: "Download CV", hint: "File", type: "link", target: PROFILE.resumeUrl },
  ].filter(Boolean);
