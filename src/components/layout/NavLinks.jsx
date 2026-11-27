import { motion } from "framer-motion";
import { NAV_LINKS } from "../../data/navigation";

const NavLinks = ({ active }) => (
  <div className="hidden lg:flex items-center gap-1 text-sm font-medium text-mist">
    {NAV_LINKS.map((link) => (
      <a
        key={link.href}
        href={link.href}
        className={`relative px-3.5 py-2 rounded-full transition-colors ${
          active === link.href ? "text-snow" : "hover:text-snow"
        }`}
      >
        {active === link.href && (
          <motion.span
            layoutId="nav-active"
            className="absolute inset-0 rounded-full bg-white/[0.07] border border-white/[0.1]"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          />
        )}
        <span className="relative">{link.label}</span>
      </a>
    ))}
  </div>
);

export default NavLinks;
