import {
  SiFlutter,
  SiDart,
  SiHtml5,
  SiJavascript,
  SiBootstrap,
  SiPhp,
  SiPython,
} from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";
import { FiCpu, FiMessageSquare, FiLink2 } from "react-icons/fi";

export const TECH_ICONS = {
  flutter: { Icon: SiFlutter, color: "#54C5F8" },
  dart: { Icon: SiDart, color: "#2BB7F6" },
  html: { Icon: SiHtml5, color: "#F06529" },
  css: { Icon: FaCss3Alt, color: "#3E9BF0" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  bootstrap: { Icon: SiBootstrap, color: "#9B6BF2" },
  php: { Icon: SiPhp, color: "#8892BF" },
  python: { Icon: SiPython, color: "#FFD43B" },
  ai: { Icon: FiCpu, color: "#34F5C5" },
  prompt: { Icon: FiMessageSquare, color: "#FF7AA8" },
  api: { Icon: FiLink2, color: "#FFC86B" },
};
