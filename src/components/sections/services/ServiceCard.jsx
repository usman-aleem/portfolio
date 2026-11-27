import { motion } from "framer-motion";
import { SERVICE_ICONS } from "../../../lib/serviceIcons";
import { EASE, viewportOnce } from "../../../lib/motion";
import { SpotlightCard } from "../../ui";

const ServiceCard = ({ service, index }) => {
  const Icon = SERVICE_ICONS[service.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
    >
      <SpotlightCard className="group h-full p-7">
        <div className="flex items-start justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xl text-brand-cyan transition-all duration-300 group-hover:scale-110 group-hover:border-brand-cyan/50 group-hover:bg-brand-cyan/10">
            {Icon && <Icon />}
          </span>
          <span className="font-mono text-xs text-haze">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-snow">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">{service.description}</p>
      </SpotlightCard>
    </motion.div>
  );
};

export default ServiceCard;
