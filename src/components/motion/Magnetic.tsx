import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className="inline-flex"
      onMouseMove={(event) => {
        if (reducedMotion || window.matchMedia("(max-width: 767px)").matches) return;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        node.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "translate(0, 0)";
      }}
      style={{ transition: "transform 180ms ease-out" }}
    >
      {children}
    </motion.div>
  );
}
