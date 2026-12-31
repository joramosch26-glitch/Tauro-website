import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function DesktopCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [point, setPoint] = useState({ x: -40, y: -40 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const update = () => setEnabled(fine.matches && !reducedMotion);
    update();
    fine.addEventListener("change", update);
    return () => fine.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => setPoint({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.classList.add("tauro-cursor-none");
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("tauro-cursor-none");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c5a374] mix-blend-difference"
      animate={{ x: point.x, y: point.y }}
      transition={{ type: "tween", duration: 0.12, ease: "linear" }}
    />
  );
}
