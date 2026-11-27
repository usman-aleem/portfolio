import { motion } from "framer-motion";

// Animated stand-in shown when a project has no screenshot yet.
const ProjectMock = ({ accent, widgets, title }) => (
  <div className="relative aspect-video w-full overflow-hidden bg-ink-900">
    <div className={`absolute inset-0 bg-gradient-to-br ${accent}`} />
    <motion.div
      className="absolute -inset-10 opacity-60"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, rgba(139,124,255,0.35), transparent 45%), radial-gradient(circle at 75% 70%, rgba(34,211,238,0.3), transparent 45%)",
      }}
      animate={{ rotate: [0, 8, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    />

    <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6">
      <span className="font-display text-2xl font-semibold text-snow/90 sm:text-3xl">{title}</span>
      <div className="flex flex-wrap justify-center gap-2.5">
        {widgets.map((label, i) => (
          <motion.span
            key={label}
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            className="rounded-lg border border-white/15 bg-ink-950/60 px-3.5 py-1.5 font-mono text-[11px] text-brand-cyan backdrop-blur"
          >
            {label}
          </motion.span>
        ))}
      </div>
    </div>
  </div>
);

export default ProjectMock;
