import { FiSearch } from "react-icons/fi";

const isMac = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform);

const PaletteTrigger = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Open quick navigation"
    className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-3 pr-2 text-xs text-haze transition-colors hover:border-brand-cyan/50 hover:text-snow lg:flex"
  >
    <FiSearch />
    <span>Quick jump</span>
    <kbd className="rounded-md border border-white/10 bg-white/[0.05] px-1.5 py-0.5 font-mono text-[10px]">
      {isMac ? "⌘K" : "Ctrl K"}
    </kbd>
  </button>
);

export default PaletteTrigger;
