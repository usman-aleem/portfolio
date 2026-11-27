import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../../data/navigation";
import SocialLinks from "./SocialLinks";

const MobileMenu = ({ isOpen, onClose }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
        />
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 right-0 z-40 flex h-full w-72 sm:w-80 flex-col gap-6 border-l border-white/[0.07] bg-ink-950/95 p-8 pt-24 backdrop-blur-xl lg:hidden"
        >
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={onClose}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="font-display text-2xl font-medium text-mist transition-colors hover:text-snow"
            >
              {link.label}
            </motion.a>
          ))}
          <div className="my-2 border-t border-white/[0.07]" />
          <SocialLinks className="text-2xl gap-6" onClick={onClose} />
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default MobileMenu;
