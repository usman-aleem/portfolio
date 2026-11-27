import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { PROFILE } from "../../../data/profile";
import { Reveal, SpotlightCard } from "../../ui";
import FormField from "./FormField";

// No server needed: the message is sent through WhatsApp or the visitor's email app.
const ContactForm = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  if (!PROFILE.phone && !PROFILE.email) return null;

  const text = `Hi ${PROFILE.firstName}, I'm ${name || "someone who saw your portfolio"}.\n\n${message}`;
  const ready = message.trim().length > 0;

  const whatsappHref = `https://wa.me/${PROFILE.phone}?text=${encodeURIComponent(text)}`;
  const emailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio enquiry from ${name || "a visitor"}`,
  )}&body=${encodeURIComponent(text)}`;

  const btn =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-95";
  const disabled = ready ? "" : "pointer-events-none opacity-40";

  return (
    <Reveal className="mx-auto mb-10 max-w-2xl">
      <SpotlightCard className="p-6 sm:p-8">
        <h3 className="font-display text-xl font-semibold text-snow">Send me a message</h3>
        <p className="mt-1 text-sm text-haze">
          Write a few lines about your project — it opens straight in WhatsApp or email.
        </p>

        <div className="mt-6 space-y-4">
          <FormField
            label="Your name"
            id="cf-name"
            placeholder="e.g. Ayesha Khan"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <FormField
            label="Message"
            id="cf-message"
            textarea
            placeholder="Tell me about your idea, website or app…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {PROFILE.phone && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!ready}
              className={`${btn} ${disabled} bg-[#25D366] text-ink-950 hover:bg-[#3CE37B]`}
            >
              <FaWhatsapp className="text-lg" /> Send on WhatsApp
            </a>
          )}
          {PROFILE.email && (
            <a
              href={emailHref}
              aria-disabled={!ready}
              className={`${btn} ${disabled} bg-brand-gradient text-ink-950`}
            >
              <MdEmail className="text-lg" /> Send by Email
            </a>
          )}
        </div>
      </SpotlightCard>
    </Reveal>
  );
};

export default ContactForm;
