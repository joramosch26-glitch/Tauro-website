import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Visible React Bits Silk / Aurora treatment for the hero.
 * Canvas waves in brand gold so the motion reads in a still frame and on scroll.
 */
export default function HeroAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setCompact(media.matches);
      setEnabled(!reducedMotion);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let running = true;
    const pointer = { x: 0.5, y: 0.35 };

    const resize = () => {
      const parent = canvas.parentElement;
      const width = parent?.clientWidth ?? window.innerWidth;
      const height = parent?.clientHeight ?? window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.6);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time: number) => {
      if (!running) return;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);

      const layers = compact ? 3 : 5;
      for (let layer = 0; layer < layers; layer += 1) {
        context.beginPath();
        const amplitude = (compact ? 18 : 34) + layer * 10;
        const baseline = height * (0.18 + layer * 0.12);
        context.moveTo(0, height);
        for (let x = 0; x <= width; x += compact ? 10 : 6) {
          const wave =
            Math.sin(x * 0.006 + time / 900 + layer) * amplitude +
            Math.sin(x * 0.013 - time / 1300 + layer * 0.7) * (amplitude * 0.45);
          const pull = (pointer.y - 0.5) * 28 * (1 - layer / layers);
          context.lineTo(x, baseline + wave + pull);
        }
        context.lineTo(width, height);
        context.closePath();
        const alpha = compact ? 0.07 + layer * 0.025 : 0.09 + layer * 0.03;
        context.fillStyle = layer % 2 === 0
          ? `rgba(197, 163, 116, ${alpha})`
          : `rgba(154, 106, 37, ${alpha * 0.85})`;
        context.fill();
      }

      const glow = context.createRadialGradient(
        pointer.x * width,
        pointer.y * height,
        20,
        pointer.x * width,
        pointer.y * height,
        compact ? 180 : 320,
      );
      glow.addColorStop(0, "rgba(245, 243, 238, 0.22)");
      glow.addColorStop(1, "rgba(245, 243, 238, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      frame = window.requestAnimationFrame(draw);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / Math.max(rect.width, 1);
      pointer.y = (event.clientY - rect.top) / Math.max(rect.height, 1);
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [compact, enabled]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_20%_20%,rgba(197,163,116,0.28),transparent_42%),radial-gradient(circle_at_80%_70%,rgba(154,106,37,0.18),transparent_46%)]"
      />
    );
  }

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full mix-blend-screen"
    />
  );
}
