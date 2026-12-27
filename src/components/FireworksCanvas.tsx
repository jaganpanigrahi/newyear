import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface FireworksHandle {
  launchVolley: (count?: number) => void;
  releaseHearts: (count?: number) => void;
  burstAt: (xRatio: number, yRatio: number, colorHint?: string) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  shape: 'dot' | 'confetti' | 'spark';
  rot: number;
  vrot: number;
}

interface FloatingHeart {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  swayPhase: number;
  color: string;
}

interface Rocket {
  x: number;
  y: number;
  targetY: number;
  vy: number;
  color: string;
}

interface FireworksCanvasProps {
  /** Subtle background auto-fireworks cadence when visible */
  autoPlay?: boolean;
  className?: string;
}

const PALETTE = ['#F472B6', '#F9A8D4', '#C084FC', '#E9D5FF', '#FDE68A', '#F5D08A', '#FB7185', '#FFF8F2'];

export const FireworksCanvas = forwardRef<FireworksHandle, FireworksCanvasProps>(
  ({ autoPlay = false, className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const rocketsRef = useRef<Rocket[]>([]);
    const particlesRef = useRef<Particle[]>([]);
    const heartsRef = useRef<FloatingHeart[]>([]);
    const autoPlayRef = useRef(autoPlay);

    useEffect(() => {
      autoPlayRef.current = autoPlay;
    }, [autoPlay]);

    const explode = (cx: number, cy: number, colorHint?: string) => {
      const baseColor = colorHint || PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const secondary = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const count = 44 + Math.floor(Math.random() * 24);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 4.9;
        const shapeRoll = Math.random();
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: shapeRoll > 0.72 ? 0.055 : 0.078,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          size: shapeRoll > 0.72 ? 4 + Math.random() * 4 : 1.8 + Math.random() * 2.2,
          color: i % 3 === 0 ? secondary : baseColor,
          shape: shapeRoll > 0.78 ? 'confetti' : shapeRoll > 0.4 ? 'spark' : 'dot',
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.18,
        });
      }
      // Cap total particles for rock-solid 60fps
      if (particlesRef.current.length > 900) {
        particlesRef.current.splice(0, particlesRef.current.length - 900);
      }
    };

    const spawnRocket = (xRatio?: number, colorHint?: string) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const x = xRatio !== undefined ? w * xRatio : w * (0.14 + Math.random() * 0.72);
      rocketsRef.current.push({
        x,
        y: h + 10,
        targetY: h * (0.14 + Math.random() * 0.34),
        vy: -(8.2 + Math.random() * 3.4),
        color: colorHint || PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    const spawnHearts = (count = 28) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const heartColors = ['#F472B6', '#FB7185', '#F9A8D4', '#FDE68A', '#E9D5FF'];
      for (let i = 0; i < count; i++) {
        heartsRef.current.push({
          x: Math.random() * w,
          y: h * (0.68 + Math.random() * 0.38),
          vx: (Math.random() - 0.5) * 1.1,
          vy: -(1.4 + Math.random() * 2.5),
          size: 8 + Math.random() * 14,
          alpha: 0.95,
          decay: 0.0042 + Math.random() * 0.0035,
          swayPhase: Math.random() * Math.PI * 2,
          color: heartColors[Math.floor(Math.random() * heartColors.length)],
        });
      }
      if (heartsRef.current.length > 180) {
        heartsRef.current.splice(0, heartsRef.current.length - 180);
      }
    };

    useImperativeHandle(ref, () => ({
      launchVolley(count = 5) {
        for (let i = 0; i < count; i++) {
          window.setTimeout(() => {
            spawnRocket(0.14 + (i / Math.max(1, count - 1)) * 0.72 + (Math.random() - 0.5) * 0.08);
          }, i * 210);
        }
      },
      releaseHearts(count = 36) {
        spawnHearts(count);
      },
      burstAt(xRatio: number, yRatio: number, colorHint?: string) {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        explode(w * xRatio, h * yRatio, colorHint);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let width = canvas.clientWidth || window.innerWidth;
      let height = canvas.clientHeight || window.innerHeight;
      let rafId = 0;
      let frame = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth || window.innerWidth;
        height = canvas.clientHeight || window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      window.addEventListener('resize', resize);

      const drawHeart = (x: number, y: number, size: number, color: string, alpha: number) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = color;
        const s = size * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.72);
        ctx.bezierCurveTo(-s * 1.3, -s * 0.1, -s * 1.25, -s * 1.25, 0, -s * 0.45);
        ctx.bezierCurveTo(s * 1.25, -s * 1.25, s * 1.3, -s * 0.1, 0, s * 0.72);
        ctx.fill();
        ctx.restore();
      };

      const render = () => {
        frame += 1;
        ctx.clearRect(0, 0, width, height);

        if (autoPlayRef.current && !prefersReduced && frame % 115 === 20) {
          spawnRocket();
        }

        // Update rockets
        for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
          const r = rocketsRef.current[i];
          r.y += r.vy;
          r.vy *= 0.985;
          ctx.save();
          ctx.fillStyle = r.color;
          ctx.shadowBlur = 12;
          ctx.shadowColor = r.color;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (r.y <= r.targetY || r.vy > -1.2) {
            explode(r.x, r.y, r.color);
            rocketsRef.current.splice(i, 1);
          }
        }

        // Update burst particles
        for (let i = particlesRef.current.length - 1; i >= 0; i--) {
          const p = particlesRef.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.982;
          p.vy = p.vy * 0.982 + p.gravity;
          p.alpha -= p.decay;
          p.rot += p.vrot;

          if (p.alpha <= 0.01) {
            particlesRef.current.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          if (p.shape === 'confetti') {
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillRect(-p.size * 0.5, -p.size * 0.25, p.size, p.size * 0.5);
          } else {
            if (p.shape === 'spark') {
              ctx.shadowBlur = 10;
              ctx.shadowColor = p.color;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // Update floating glowing hearts
        for (let i = heartsRef.current.length - 1; i >= 0; i--) {
          const h = heartsRef.current[i];
          h.swayPhase += 0.032;
          h.x += h.vx + Math.sin(h.swayPhase) * 0.65;
          h.y += h.vy;
          h.alpha -= h.decay;
          if (h.alpha <= 0.01 || h.y < -40) {
            heartsRef.current.splice(i, 1);
            continue;
          }
          drawHeart(h.x, h.y, h.size, h.color, h.alpha);
        }

        rafId = window.requestAnimationFrame(render);
      };

      render();

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none h-full w-full ${className}`}
      />
    );
  }
);

FireworksCanvas.displayName = 'FireworksCanvas';
