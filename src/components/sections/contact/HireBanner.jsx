import { FiArrowUpRight } from "react-icons/fi";
import { PROFILE } from "../../../data/profile";
import { Button, Reveal } from "../../ui";

// Big call-to-action. Uses email (pre-filled brief) when set, otherwise WhatsApp.
const HireBanner = () => {
  const subject = encodeURIComponent("Opportunity: Flutter / Web / GenAI Developer");
  const body = encodeURIComponent(
    `Hi ${PROFILE.firstName},\n\nI came across your portfolio and would love to discuss an opportunity.\n\nDetails:\n- Company / Project:\n- Type (Full-time / Internship / Freelance):\n- Remote or on-site:\n\nLooking forward to connecting!`,
  );
  const useEmail = Boolean(PROFILE.email);
  const href = useEmail
    ? `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
    : `https://wa.me/${PROFILE.phone}?text=${encodeURIComponent(
        `Hi ${PROFILE.firstName}, I came across your portfolio and would love to discuss an opportunity.`,
      )}`;

  if (!useEmail && !PROFILE.phone) return null;

  return (
    <Reveal className="mx-auto mb-10 max-w-4xl">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/70 p-8 text-center shadow-glow sm:p-12">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-violet/30 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-brand-cyan/25 blur-[90px]" />
        <div className="relative">
          <span className="eyebrow inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-blink rounded-full bg-brand-mint" />
            {PROFILE.status}
          </span>
          <h3 className="mt-4 font-display text-3xl font-semibold text-snow sm:text-5xl">
            Have a project <span className="gradient-text-animated">in mind?</span>
          </h3>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-mist sm:text-base">
            Whether it's a website, a mobile app or an AI-powered feature — let's talk and turn it into something real.
          </p>
          <div className="mt-8">
            <Button href={href} external={!useEmail} variant="primary" icon={FiArrowUpRight}>
              Hire Me
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export default HireBanner;
