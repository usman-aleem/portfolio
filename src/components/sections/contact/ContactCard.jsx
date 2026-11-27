import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../../../lib/motion";
import { SpotlightCard } from "../../ui";

const ContactCard = ({ card, index }) => {
  const Icon = card.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, delay: index * 0.09, ease: EASE }}
    >
      <SpotlightCard className="group flex h-full flex-col items-center justify-between p-6 text-center">
        <div className="flex flex-col items-center">
          <Icon className={`mb-4 text-4xl transition-transform duration-300 group-hover:scale-110 ${card.iconClass}`} />
          <h3 className="mb-1 text-lg font-semibold text-snow">{card.title}</h3>
          <p className="mb-2 break-all text-sm text-snow/80">{card.subtitle}</p>
          <p className="mb-6 text-xs leading-relaxed text-haze">{card.body}</p>
        </div>
        <a
          href={card.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${card.ctaClass}`}
        >
          {card.cta}
        </a>
      </SpotlightCard>
    </motion.div>
  );
};

export default ContactCard;
