import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const words = ["Interior", "Cabinetry", "Exterior"];

export function RotatingAccent() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <p className="mt-5 flex flex-wrap items-baseline gap-x-3 text-lg font-medium tracking-[-0.02em] text-white/80 sm:text-xl">
      <span>Finish systems for</span>
      <span className="inline-flex min-h-[1.4em] min-w-[8.5rem] items-center text-[#e4c48a]">
        {!ready || reducedMotion ? (
          <span>{words[0]}</span>
        ) : (
          <motion.span
            key={words[index]}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {words[index]}
          </motion.span>
        )}
      </span>
    </p>
  );
}
