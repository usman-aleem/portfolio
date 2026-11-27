import { useEffect, useRef } from "react";
import { animate, motion } from "framer-motion";

// Progress bar + percentage counter that finish in sync with the intro.
const LoaderProgress = () => {
  const label = useRef(null);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.9,
      ease: [0.76, 0, 0.24, 1],
      onUpdate: (v) => {
        if (label.current) label.current.textContent = `${Math.round(v)}%`;
      },
    });
    return () => controls.stop();
  }, []);

  return (
    <div className="flex w-52 flex-col items-center gap-3">
      <div className="relative h-1 w-full overflow-hidden rounded bg-white/[0.07]">
        <motion.div
          className="h-full rounded bg-brand-gradient"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          style={{ transformOrigin: "left" }}
          transition={{ duration: 1.9, ease: [0.76, 0, 0.24, 1] }}
        />
      </div>
      <span ref={label} className="font-mono text-xs tracking-widest text-mist">
        0%
      </span>
    </div>
  );
};

export default LoaderProgress;
