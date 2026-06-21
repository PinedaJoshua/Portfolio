"use client";

import { useTilt } from "@/components/TiltCard";

/* ─── Parallax layer ──────────────────────────────────────────────────────── */

function ParallaxLayer({
  children,
  depth = 1,
  className = "",
}: {
  children: React.ReactNode;
  depth?: number;
  className?: string;
}) {
  const { tiltX, tiltY, isHovered } = useTilt();

  const easeOut = "0.65s cubic-bezier(0.23, 1, 0.32, 1)";
  const easeIn  = "0.08s linear";

  return (
    <div
      className={className}
      style={{
        transform: `translateX(${tiltY * depth * -1.4}px) translateY(${tiltX * depth * 1.4}px)`,
        transition: `transform ${isHovered ? easeIn : easeOut}`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Card ────────────────────────────────────────────────────────────────── */

export default function HeroCodeCard() {
  return (
    <div className="bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-700/70 overflow-hidden shadow-2xl shadow-black/50 w-full max-w-sm">

      {/* Terminal header — highest depth = moves most */}
      <ParallaxLayer depth={2.2}>
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/80 border-b border-slate-700/50">
          <span className="w-3 h-3 rounded-full bg-red-500/90" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/90" />
          <span className="w-3 h-3 rounded-full bg-green-500/90" />
          <span className="ml-2 text-xs text-slate-500 font-mono">~/portfolio — zsh</span>
        </div>
      </ParallaxLayer>

      {/* Code block — mid depth */}
      <ParallaxLayer depth={1} className="p-5 font-mono text-sm leading-relaxed">
        <p className="text-slate-500 text-xs mb-3">{"// developer.ts"}</p>
        <div className="space-y-0.5">
          <p>
            <span className="text-purple-400">const</span>
            <span className="text-white mx-1.5">me</span>
            <span className="text-slate-400">= {"{"}</span>
          </p>
          <p className="ml-4">
            <span className="text-sky-300">name</span>
            <span className="text-slate-400">: </span>
            <span className="text-emerald-400">&apos;Joshua Pineda&apos;</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="ml-4">
            <span className="text-sky-300">role</span>
            <span className="text-slate-400">: </span>
            <span className="text-emerald-400">&apos;Fullstack Dev&apos;</span>
            <span className="text-slate-500">,</span>
          </p>
          <p className="ml-4">
            <span className="text-sky-300">stack</span>
            <span className="text-slate-400">: [</span>
            <span className="text-emerald-400">&apos;Next.js&apos;</span>
            <span className="text-slate-400">, </span>
            <span className="text-emerald-400">&apos;Node&apos;</span>
            <span className="text-slate-400">],</span>
          </p>
          <p className="ml-4">
            <span className="text-sky-300">available</span>
            <span className="text-slate-400">: </span>
            <span className="text-orange-400">true</span>
            <span className="text-slate-500">,</span>
          </p>
          <p>
            <span className="text-slate-400">{"}"}</span>
          </p>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-slate-400 text-xs">
          <span className="text-indigo-400 text-sm font-bold">❯</span>
          <span>hire --dev joshua</span>
          <span className="inline-block w-2 h-[15px] bg-indigo-400 animate-pulse ml-0.5 rounded-sm" />
        </div>
      </ParallaxLayer>

      {/* Status bar — lowest depth = subtle movement */}
      <ParallaxLayer depth={0.5}>
        <div className="px-4 py-2.5 border-t border-slate-700/50 bg-slate-900/50 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-slate-400 font-mono">Available for hire</span>
          <span className="ml-auto text-xs text-slate-600 font-mono">TS 5.x</span>
        </div>
      </ParallaxLayer>
    </div>
  );
}
