import {useEffect, useRef} from 'react';

export interface MistBurstEvent {
  id: number;
  clientX: number;
  clientY: number;
  color: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  isBurst: boolean;
}

export function AtmosphereCanvas({
  burstEvent,
}: {
  burstEvent: MistBurstEvent | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({x: -1000, y: -1000});

  useEffect(() => {
    if (!burstEvent || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const originX = burstEvent.clientX - rect.left;
    const originY = burstEvent.clientY - rect.top;
    const count = 48;
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() - 0.5) * Math.PI * 1.4 - Math.PI / 2;
      const speed = 1.2 + Math.random() * 4.2;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        radius: 1.2 + Math.random() * 3.4,
        alpha: 0.75 + Math.random() * 0.25,
        life: 0,
        maxLife: 65 + Math.random() * 55,
        color: burstEvent.color,
        isBurst: true,
      });
    }
  }, [burstEvent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const syncSize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = Math.max(1, w);
      canvas.height = Math.max(1, h);
      return {w: canvas.width, h: canvas.height};
    };

    let {w: width, h: height} = syncSize();

    const resizeObserver = new ResizeObserver(() => {
      const next = syncSize();
      width = next.w;
      height = next.h;
    });
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});

    particlesRef.current = [];
    const ambientCount = prefersReducedMotion ? 10 : 32;
    for (let i = 0; i < ambientCount; i++) {
      particlesRef.current.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.12 - Math.random() * 0.28,
        radius: 0.8 + Math.random() * 1.9,
        alpha: 0.12 + Math.random() * 0.32,
        life: Math.random() * 200,
        maxLife: 999999,
        color: i % 3 === 0 ? '#e0a458' : '#a8a29e',
        isBurst: false,
      });
    }

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        if (!prefersReducedMotion) {
          const dx = p.x - pointerRef.current.x;
          const dy = p.y - pointerRef.current.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 16000 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 126) * 0.08;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.isBurst) {
            p.vx *= 0.965;
            p.vy *= 0.965;
            p.vy -= 0.015;
            p.life += 1;
          } else {
            p.vx *= 0.992;
            p.vy = Math.max(-0.45, Math.min(-0.1, p.vy * 0.992));
            if (p.y < -10) {
              p.y = height + 10;
              p.x = Math.random() * width;
            }
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
          }
        }

        if (p.isBurst && p.life >= p.maxLife) continue;

        const lifeRatio = p.isBurst ? 1 - p.life / p.maxLife : 1;
        const opacity = p.alpha * lifeRatio;

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.isBurst) {
          ctx.globalAlpha = opacity * 0.28;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        nextParticles.push(p);
      }
      particlesRef.current = nextParticles;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30"
    />
  );
}
