import { useEffect, useRef } from "react";

type OrbProps = {
  awake: boolean;
  level: number;
};

export default function Orb({ awake, level }: OrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const awakeRef = useRef(awake);
  const levelRef = useRef(level);
  awakeRef.current = awake;
  levelRef.current = level;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const particles = Array.from({ length: 420 }, () => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      return { theta, phi, speed: 0.15 + Math.random() * 0.35, size: 0.6 + Math.random() * 1.4 };
    });

    let frame = 0;
    let raf = 0;

    const resize = () => {
      const size = Math.min(canvas.clientWidth, canvas.clientHeight) * window.devicePixelRatio;
      canvas.width = size;
      canvas.height = size;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      frame += 1;
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;
      const pulse = awakeRef.current ? 1.08 : 1;
      const radius = Math.min(width, height) * 0.28 * pulse * (1 + levelRef.current * 0.35);
      context.clearRect(0, 0, width, height);

      const glow = context.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.8);
      glow.addColorStop(0, "rgba(120, 230, 255, 0.28)");
      glow.addColorStop(0.45, "rgba(40, 140, 190, 0.08)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      for (const particle of particles) {
        const spin = frame * 0.004 * particle.speed;
        const x3 = Math.sin(particle.phi) * Math.cos(particle.theta + spin);
        const y3 = Math.cos(particle.phi);
        const z3 = Math.sin(particle.phi) * Math.sin(particle.theta + spin);
        const depth = (z3 + 1.4) / 2.4;
        const x = cx + x3 * radius;
        const y = cy + y3 * radius * 0.92;
        context.beginPath();
        context.fillStyle = `rgba(${140 + depth * 80}, ${220 + depth * 30}, 255, ${0.25 + depth * 0.7})`;
        context.arc(x, y, particle.size * depth * window.devicePixelRatio, 0, Math.PI * 2);
        context.fill();
      }

      raf = window.requestAnimationFrame(draw);
    };
    raf = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="jarvis-orb" aria-hidden="true" />;
}
