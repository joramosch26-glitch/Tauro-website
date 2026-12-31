import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  inView?: boolean;
};

/**
 * Magic UI Blur Fade, adapted so prerendered HTML stays visible.
 * Animation starts only after hydration, and only for content that is still
 * below the first reading area.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.55,
  offset = 28,
  direction = "up",
  inView = true,
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [fromHidden, setFromHidden] = useState(false);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  useLayoutEffect(() => {
    if (reducedMotion) return;
    const node = ref.current;
    if (!node) return;
    const belowFold = node.getBoundingClientRect().top > window.innerHeight * 0.82;
    setFromHidden(belowFold);
    setReady(true);
  }, [reducedMotion]);

  if (!ready || reducedMotion) {
    return (
      <div ref={ref} className={className} data-no-reveal="true">
        {children}
      </div>
    );
  }

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const hiddenOffset =
    direction === "up" || direction === "left" ? offset : -offset;
  const shown = !inView || isInView || !fromHidden;

  return (
    <motion.div
      ref={ref}
      className={className}
      data-no-reveal="true"
      initial={fromHidden ? { opacity: 0, [axis]: hiddenOffset } : false}
      animate={
        shown
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, [axis]: hiddenOffset }
      }
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
