import {useEffect, useRef} from "react";
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame} from "remotion";

const SEED = 42;
const COUNT = 100;

const rand = (n: number) => {
  const x = Math.sin(n + SEED) * 10000;
  return x - Math.floor(x);
};

interface Particle {
  x: number;
  y: number;
  r: number;
  speedX: number;
  speedY: number;
  opacity: number;
  phase: number;
}

const makeParticles = (w: number, h: number): Particle[] =>
  Array.from({length: COUNT}, (_, i) => ({
    x: rand(i * 1.1) * w,
    y: rand(i * 2.3) * h,
    r: 1 + rand(i * 3.7) * 3,
    speedX: (rand(i * 4.1) - 0.5) * 0.3,
    speedY: (rand(i * 5.9) - 0.5) * 0.2,
    opacity: 0.1 + rand(i * 6.3) * 0.5,
    phase: rand(i * 7.1) * Math.PI * 2,
  }));

interface BioParticlesProps {
  width?: number;
  height?: number;
}

export const BioParticles: React.FC<BioParticlesProps> = ({width = 1080, height = 1920}) => {
  const frame = useCurrentFrame();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>(makeParticles(width, height));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const handle = delayRender("BioParticles");
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      continueRender(handle);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    const t = frame / 30;

    particles.current.forEach((p, i) => {
      const x = ((p.x + p.speedX * frame) % width + width) % width;
      const y =
        ((p.y + p.speedY * frame + Math.sin(t + p.phase) * 8) % height + height) % height;
      const opacity = p.opacity * (0.7 + Math.sin(t * 0.8 + p.phase) * 0.3);

      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(204,119,34,${opacity})`;
      ctx.fill();

      // filaments to nearby particles
      for (let j = i + 1; j < Math.min(i + 6, COUNT); j++) {
        const p2 = particles.current[j];
        const x2 = ((p2.x + p2.speedX * frame) % width + width) % width;
        const y2 =
          ((p2.y + p2.speedY * frame + Math.sin(t + p2.phase) * 8) % height + height) % height;
        const dist = Math.hypot(x - x2, y - y2);
        if (dist < 80) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = `rgba(204,119,34,${(1 - dist / 80) * 0.15})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    continueRender(handle);
  }, [frame, width, height]);

  return (
    <AbsoluteFill>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{position: "absolute", top: 0, left: 0, width: "100%", height: "100%"}}
      />
    </AbsoluteFill>
  );
};
