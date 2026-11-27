import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
import { buildCommands } from "../../lib/commands";
import CommandItem from "./CommandItem";

// Ctrl/Cmd+K quick-jump: search sections, projects and contact links.
const CommandPalette = ({ open, onClose }) => {
  const commands = useMemo(buildCommands, []);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const results = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    if (open) {
      setQuery("");
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const run = (cmd) => {
    onClose();
    if (cmd.type === "scroll") {
      setTimeout(() => document.querySelector(cmd.target)?.scrollIntoView({ behavior: "smooth" }), 180);
    } else if (cmd.type === "mail") {
      window.location.href = cmd.target;
    } else {
      window.open(cmd.target, "_blank", "noopener,noreferrer");
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[index]) run(results[index]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] flex items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl shadow-glow"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <FiSearch className="text-haze" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIndex(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Jump to a section, project or link…"
                className="w-full bg-transparent py-4 text-sm text-snow outline-none placeholder:text-haze"
              />
              <kbd className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-haze">Esc</kbd>
            </div>
            <ul role="listbox" className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && <li className="px-4 py-6 text-center text-sm text-haze">No results</li>}
              {results.map((cmd, i) => (
                <CommandItem key={cmd.id} command={cmd} active={i === index} onSelect={run} onHover={() => setIndex(i)} />
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
