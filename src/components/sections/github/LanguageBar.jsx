import { motion } from "framer-motion";
import { languageColor } from "../../../lib/languageColors";

// Stacked bar of the languages used across public repos.
const LanguageBar = ({ repos }) => {
  const counts = {};
  repos.forEach((r) => r.language && (counts[r.language] = (counts[r.language] || 0) + 1));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  if (total === 0) return null;
  const list = Object.entries(counts).sort((a, b) => b[1] - a[1]);

  return (
    <div className="mt-6">
      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        {list.map(([lang, n], i) => (
          <motion.div
            key={lang}
            initial={{ width: 0 }}
            whileInView={{ width: `${(n / total) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
            style={{ backgroundColor: languageColor(lang) }}
            title={lang}
          />
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
        {list.map(([lang, n]) => (
          <li key={lang} className="flex items-center gap-2 font-mono text-[11px] text-mist">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: languageColor(lang) }} />
            {lang} <span className="text-haze">{Math.round((n / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LanguageBar;
