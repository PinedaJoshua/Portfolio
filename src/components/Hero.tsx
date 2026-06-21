import HeroBackground from "@/components/HeroBackground";
import TiltCard from "@/components/TiltCard";
import HeroCodeCard from "@/components/HeroCodeCard";

export default function Hero() {
  return (
    <div id="home" className="relative min-h-screen overflow-hidden">
      {/* ── Video / animated-gradient background (hero only) ── */}
      {/*  Drop an MP4 into /public/videos/hero-bg.mp4 to enable the video layer. */}
      {/*  The aurora gradient fallback is always visible underneath.              */}
      <HeroBackground videoSrc="/videos/hero-bg.mp4" />

      {/* ── Main content ── */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-4 sm:px-6 pt-16 pb-20">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left — text */}
            <div>
              <p className="text-indigo-400 font-mono text-sm mb-4 tracking-widest uppercase">
                Hello, world — I&apos;m
              </p>
              <h1 className="text-5xl sm:text-7xl font-bold text-white mb-4 leading-tight">
                Joshua{" "}
                <span className="text-indigo-400">Pineda</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-400 mb-6">
                Fullstack Developer
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl">
                I build fast, accessible, and production-ready web applications
                — from pixel-perfect UIs to scalable back-end APIs. Passionate
                about clean code and great developer experience.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors text-sm"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-lg border border-slate-600 text-slate-300 font-medium hover:border-indigo-500 hover:text-white transition-colors text-sm"
                >
                  Get In Touch
                </a>
              </div>
            </div>

            {/* Right — interactive tilt card */}
            <div className="flex justify-center lg:justify-end">
              <TiltCard className="w-full max-w-sm">
                <HeroCodeCard />
              </TiltCard>
            </div>

          </div>
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-slate-500 text-xs z-10">
        <span>scroll</span>
        <span className="animate-bounce">↓</span>
      </div>
    </div>
  );
}
