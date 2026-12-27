import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  vy: number;
  vx: number;
  swayPhase: number;
  swaySpeed: number;
  angle: number;
  spin: number;
  opacity: number;
  hue: string;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
}

interface AmbientSkyProps {
  /** Extra romantic petal density during the Date Invitation highlight */
  boostRomance?: boolean;
}

export function AmbientSky({ boostRomance = false }: AmbientSkyProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(boostRomance);

  useEffect(() => {
    boostRef.current = boostRomance;
  }, [boostRomance]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const starPalette = ['#FFFDF9', '#FDE68A', '#F9A8D4', '#E9D5FF'];
    const petalPalette = [
      'rgba(249, 168, 212, 0.42)',
      'rgba(244, 114, 182, 0.34)',
      'rgba(251, 113, 133, 0.3)',
      'rgba(233, 213, 255, 0.28)',
    ];
    const dustPalette = ['rgba(253,230,138,0.34)', 'rgba(249,168,212,0.28)', 'rgba(233,213,255,0.28)'];

    const isMobile = width < 768;
    const starCount = isMobile ? 75 : 145;
    const petalCount = isMobile ? 11 : 22;
    const dustCount = isMobile ? 16 : 30;

    let stars: Star[] = [];
    let petals: Petal[] = [];
    let dust: DustMote[] = [];
    const shootingStars: ShootingStar[] = [];
    const cursorSparks: Spark[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.35,
        alpha: Math.random() * 0.65 + 0.25,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        color: starPalette[Math.floor(Math.random() * starPalette.length)],
      }));

      petals = Array.from({ length: petalCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 5 + 4,
        vy: Math.random() * 0.36 + 0.22,
        vx: Math.random() * 0.24 - 0.12,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.014 + 0.006,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        opacity: Math.random() * 0.5 + 0.3,
        hue: petalPalette[Math.floor(Math.random() * petalPalette.length)],
      }));

      dust = Array.from({ length: dustCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.8,
        vy: -(Math.random() * 0.16 + 0.06),
        vx: (Math.random() - 0.5) * 0.1,
        phase: Math.random() * Math.PI * 2,
        color: dustPalette[Math.floor(Math.random() * dustPalette.length)],
      }));
    };

    resize();
    seed();

    const handleResize = () => {
      resize();
      seed();
    };

    let lastSparkTime = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (isTouch || prefersReduced) return;
      const now = performance.now();
      if (now - lastSparkTime < 34) return;
      lastSparkTime = now;
      if (cursorSparks.length > 48) return;
      cursorSparks.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.65,
        vy: -Math.random() * 0.55 - 0.15,
        life: 0,
        maxLife: 34 + Math.random() * 18,
        r: Math.random() * 2.1 + 1,
        color: starPalette[Math.floor(Math.random() * starPalette.length)],
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let frame = 0;
    let nextShoot = 220;

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = boostRef.current ? Math.min(0.9, p.opacity * 1.35) : p.opacity;
      ctx.fillStyle = p.hue;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.7, p.size * 0.95, p.size * 0.6, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.95, p.size * 0.6, -p.size * 0.9, -p.size * 0.7, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = prefersReduced
          ? s.alpha
          : s.alpha * (0.55 + 0.45 * Math.sin(frame * s.speed + s.phase));
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.35 && twinkle > 0.62) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = s.color;
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReduced) {
        // Subtle rising dust motes
        for (let i = 0; i < dust.length; i++) {
          const d = dust[i];
          d.y += d.vy;
          d.x += d.vx + Math.sin(frame * 0.008 + d.phase) * 0.14;
          if (d.y < -10) {
            d.y = height + 10;
            d.x = Math.random() * width;
          }
          ctx.save();
          ctx.globalAlpha = 0.4 + 0.35 * Math.sin(frame * 0.015 + d.phase);
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Drifting translucent rose petals
        const speedMult = boostRef.current ? 1.4 : 1;
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.swayPhase += p.swaySpeed;
          p.y += p.vy * speedMult;
          p.x += (p.vx + Math.sin(p.swayPhase) * 0.38) * speedMult;
          p.angle += p.spin;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;
          drawPetal(p);
        }

        // Occasional shooting stars
        if (frame >= nextShoot) {
          nextShoot = frame + 260 + Math.floor(Math.random() * 280);
          shootingStars.push({
            x: Math.random() * width * 0.72,
            y: Math.random() * height * 0.32,
            vx: 7.5 + Math.random() * 3.5,
            vy: 3.1 + Math.random() * 1.8,
            length: 110 + Math.random() * 65,
            life: 0,
            maxLife: 48,
          });
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;
          const progress = st.life / st.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.85;
          const tailX = st.x - (st.vx / 8.5) * st.length;
          const tailY = st.y - (st.vy / 8.5) * st.length;
          const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 250, 232, ${alpha})`);
          grad.addColorStop(0.4, `rgba(249, 168, 212, ${alpha * 0.5})`);
          grad.addColorStop(1, 'rgba(192, 132, 252, 0)');
          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(st.x, st.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          ctx.restore();

          if (st.life >= st.maxLife) shootingStars.splice(i, 1);
        }

        // Subtle desktop cursor sparkle trail
        for (let i = cursorSparks.length - 1; i >= 0; i--) {
          const sp = cursorSparks[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.life += 1;
          const alpha = Math.max(0, 1 - sp.life / sp.maxLife) * 0.7;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = sp.color;
          ctx.shadowBlur = 8;
          ctx.shadowColor = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r * (1 - sp.life / (sp.maxLife * 1.4)), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          if (sp.life >= sp.maxLife) cursorSparks.splice(i, 1);
        }

        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
