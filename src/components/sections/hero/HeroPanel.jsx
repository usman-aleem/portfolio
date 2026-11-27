import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroPanelTabs from "./HeroPanelTabs";
import CodeContent from "./CodeContent";
import AppFlowPanel from "./AppFlowPanel";
import DeployLogPanel from "./DeployLogPanel";

const CONTENT = { code: CodeContent, flow: AppFlowPanel, deploy: DeployLogPanel };

// Glass panel that tilts toward the cursor and switches between three views.
const HeroPanel = () => {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState("code");
  const Content = CONTENT[active];

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -8, y: px * 10 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative z-10 h-full w-full"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="glass-panel flex h-full w-full flex-col rounded-3xl p-6 shadow-glow"
        style={{ transformStyle: "preserve-3d" }}
      >
        <HeroPanelTabs active={active} onChange={setActive} />
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <Content />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default HeroPanel;
