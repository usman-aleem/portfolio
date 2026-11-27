import { useState } from "react";
import { motion } from "framer-motion";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { NAV_LINKS } from "../../data/navigation";
import useScrollSpy from "../../hooks/useScrollSpy";
import useHideOnScroll from "../../hooks/useHideOnScroll";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import SocialLinks from "./SocialLinks";
import MobileMenu from "./MobileMenu";
import PaletteTrigger from "./PaletteTrigger";

const HREFS = NAV_LINKS.map((l) => l.href);

const Navbar = ({ onOpenPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { hidden, scrolled } = useHideOnScroll();
  const active = useScrollSpy(HREFS);

  return (
    <>
      <motion.nav
        animate={{ y: hidden && !isOpen ? -100 : 0 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between border-b px-6 py-3 transition-colors duration-300 lg:px-10 ${
          scrolled
            ? "border-white/[0.07] bg-ink-950/70 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center gap-10">
          <Logo />
          <NavLinks active={active} />
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <PaletteTrigger onClick={onOpenPalette} />
          <SocialLinks />
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((v) => !v)}
          className="z-50 flex items-center text-2xl text-snow lg:hidden"
        >
          {isOpen ? <IoClose /> : <FiMenu />}
        </button>
      </motion.nav>

      <MobileMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export default Navbar;
