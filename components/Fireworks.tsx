"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  gravity: number;
}

interface Firework {
  x: number;
  y: number;
  targetY: number;
  color: string;
  speed: number;
  trail: { x: number; y: number }[];
  exploded: boolean;
  particles: Particle[];
}

const COLORS = [
  "#c9a96e",
  "#e8d5a3",
  "#f5f0e8",
  "#d4af37",
  "#ffd700",
  "#fff8dc",
];

export default function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fireworksRef = useRef<Firework[]>([]);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const createParticles = (x: number, y: number, color: string, count: number = 100): Particle[] => {
      return Array.from({ length: count }, () => {
        const angle = (Math.PI * 2 * Math.random());
        const speed = Math.random() * 6 + 2;
        return {
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 4 + 0.5,
          color,
          life: 0,
          maxLife: Math.random() * 80 + 50,
          gravity: 0.025,
        };
      });
    };

    const launchFirework = () => {
      const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
      const targetY = Math.random() * canvas.height * 0.5 + canvas.height * 0.1;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];

      fireworksRef.current.push({
        x,
        y: canvas.height,
        targetY,
        color,
        speed: (canvas.height - targetY) / 60 + 2,
        trail: [],
        exploded: false,
        particles: [],
      });
    };

    // Launch multiple fireworks initially
    for (let i = 0; i < 8; i++) {
      setTimeout(launchFirework, i * 200);
    }

    // Continue launching
    const launchInterval = setInterval(launchFirework, 400);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const remaining: Firework[] = [];

      for (const fw of fireworksRef.current) {
        if (!fw.exploded) {
          // Rise phase
          fw.trail.push({ x: fw.x, y: fw.y });
          if (fw.trail.length > 8) fw.trail.shift();

          fw.y -= fw.speed;
          fw.x += (Math.random() - 0.5) * 1.5;

          // Draw trail
          ctx.beginPath();
          ctx.moveTo(fw.trail[0]?.x ?? fw.x, fw.trail[0]?.y ?? fw.y);
          for (let i = 1; i < fw.trail.length; i++) {
            ctx.lineTo(fw.trail[i].x, fw.trail[i].y);
          }
          ctx.strokeStyle = fw.color + "40";
          ctx.lineWidth = 2;
          ctx.stroke();

          // Draw rocket
          ctx.beginPath();
          ctx.arc(fw.x, fw.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = fw.color;
          ctx.fill();

          // Explode
          if (fw.y <= fw.targetY || fw.y < 50) {
            fw.exploded = true;
            fw.particles = createParticles(fw.x, fw.y, fw.color);

            // Add secondary burst with different color
            const secondaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];
            const secondary = createParticles(fw.x, fw.y, secondaryColor, 60);
            fw.particles.push(...secondary);

            // Add tertiary ring burst
            const tertiaryColor = COLORS[Math.floor(Math.random() * COLORS.length)];
            const tertiary = createParticles(fw.x, fw.y, tertiaryColor, 30);
            for (const p of tertiary) {
              p.size *= 1.5;
              p.vx *= 1.8;
              p.vy *= 1.8;
            }
            fw.particles.push(...tertiary);
          }
        }

        if (fw.exploded) {
          // Particle phase
          const aliveParticles: Particle[] = [];

          for (const p of fw.particles) {
            p.life++;
            if (p.life > p.maxLife) continue;

            p.vy += p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.99;
            p.vy *= 0.99;

            const alpha = 1 - p.life / p.maxLife;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
            ctx.fillStyle = p.color + Math.floor(alpha * 255).toString(16).padStart(2, "0");
            ctx.fill();

            // Glow effect
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 3 * alpha, 0, Math.PI * 2);
            ctx.fillStyle = p.color + Math.floor(alpha * 40).toString(16).padStart(2, "0");
            ctx.fill();

            aliveParticles.push(p);
          }

          fw.particles = aliveParticles;
          if (aliveParticles.length > 0) {
            remaining.push(fw);
          }
        } else {
          remaining.push(fw);
        }
      }

      fireworksRef.current = remaining;

      // Dim background effect
      ctx.fillStyle = "rgba(10, 10, 26, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameRef.current);
      clearInterval(launchInterval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
