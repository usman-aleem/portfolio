import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// Reveals `total` items one at a time, then pauses and loops.
export default function useLineReveal(total, { step = 520, pause = 2600, resetKey } = {}) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(total);
      return;
    }
    let i = 0;
    let id;
    setCount(0);
    const tick = () => {
      i += 1;
      setCount(i);
      if (i <= total) {
        id = setTimeout(tick, step);
      } else {
        id = setTimeout(() => {
          i = 0;
          setCount(0);
          id = setTimeout(tick, step);
        }, pause);
      }
    };
    id = setTimeout(tick, 450);
    return () => clearTimeout(id);
  }, [total, step, pause, reduce, resetKey]);

  return count;
}
