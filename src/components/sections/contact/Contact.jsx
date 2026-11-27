import { CONTACT_COPY } from "../../../data/contact";
import { SectionHeading } from "../../ui";
import ContactCard from "./ContactCard";
import ContactForm from "./ContactForm";
import HireBanner from "./HireBanner";
import { getContactCards } from "./contactCards";

const Contact = () => {
  const cards = getContactCards();
  return (
    <section id="contact" className="scroll-mt-12 pb-24 pt-24">
      <SectionHeading
        eyebrow={CONTACT_COPY.eyebrow}
        title={CONTACT_COPY.title}
        muted={CONTACT_COPY.titleMuted}
        subtitle={CONTACT_COPY.intro}
      />
      <HireBanner />
      <ContactForm />
      <div
        className={`mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 ${
          cards.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        {cards.map((card, i) => (
          <ContactCard key={card.title} card={card} index={i} />
        ))}
      </div>
    </section>
  );
};

export default Contact;
