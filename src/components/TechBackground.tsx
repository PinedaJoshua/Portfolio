"use client";

import { useEffect, useRef } from "react";

/* ─── Canvas particle network ─────────────────────────────────────────────── */

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;  alpha: number;
}

function mkParticle(w: number, h: number): Particle {
  return {
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.2 + 0.4,
    alpha: Math.random() * 0.35 + 0.1,
  };
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0, H = 0;
    let pts: Particle[] = [];
    const MAX_LINK = 130;
    const COLOR    = "99,102,241";

    function resize() {
      W = canvas!.offsetWidth;
      H = canvas!.offsetHeight;
      canvas!.width  = W;
      canvas!.height = H;
      const count = Math.min(70, Math.round((W * H) / 14000));
      pts = Array.from({ length: count }, () => mkParticle(W, H));
    }

    function tick() {
      ctx!.clearRect(0, 0, W, H);

      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; else if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; else if (p.y > H) p.y = 0;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${COLOR},${p.alpha})`;
        ctx!.fill();
      }

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_LINK) {
            ctx!.beginPath();
            ctx!.moveTo(pts[i].x, pts[i].y);
            ctx!.lineTo(pts[j].x, pts[j].y);
            ctx!.strokeStyle = `rgba(${COLOR},${(1 - d / MAX_LINK) * 0.18})`;
            ctx!.lineWidth = 0.6;
            ctx!.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    resize();
    tick();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);
    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden
    />
  );
}

/* ─── Floating code glyphs ────────────────────────────────────────────────── */

const GLYPHS = [
  { t: "</>"    , l:  4, dur: 18, delay:  -3 },
  { t: "{ }"   , l: 12, dur: 24, delay: -10 },
  { t: "=>"    , l: 21, dur: 16, delay:  -6 },
  { t: "async" , l: 30, dur: 20, delay: -18 },
  { t: "import", l: 38, dur: 22, delay:  -1 },
  { t: "npm"   , l: 47, dur: 17, delay: -14 },
  { t: "()"    , l: 54, dur: 25, delay:  -8 },
  { t: "&&"    , l: 62, dur: 19, delay: -20 },
  { t: "0x1F"  , l: 70, dur: 23, delay:  -5 },
  { t: "const" , l: 78, dur: 15, delay: -12 },
  { t: "fn()"  , l: 86, dur: 21, delay:  -2 },
  { t: "[]"    , l: 93, dur: 18, delay: -16 },
  { t: ".tsx"  , l:  8, dur: 26, delay:  -9 },
  { t: "git"   , l: 26, dur: 20, delay: -22 },
  { t: "true"  , l: 43, dur: 17, delay:  -4 },
  { t: "404"   , l: 58, dur: 23, delay: -11 },
  { t: "//..."  , l: 74, dur: 19, delay: -17 },
  { t: "null"  , l: 90, dur: 16, delay:  -7 },
];

function FloatingGlyphs() {
  return (
    <>
      {GLYPHS.map((g, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute bottom-0 font-mono text-indigo-400/[0.07] text-xs select-none pointer-events-none whitespace-nowrap"
          style={{
            left: `${g.l}%`,
            animation: `float-up ${g.dur}s linear ${g.delay}s infinite`,
          }}
        >
          {g.t}
        </span>
      ))}
    </>
  );
}

/* ─── Export ──────────────────────────────────────────────────────────────── */

export default function TechBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {/* Dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(99,102,241,0.10) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Particle network */}
      <ParticleCanvas />

      {/* Floating glyphs */}
      <FloatingGlyphs />
    </div>
  );
}
