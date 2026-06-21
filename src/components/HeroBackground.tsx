"use client";

import { useRef, useState, useEffect } from "react";

interface HeroBackgroundProps {
  videoSrc?: string;
}

export default function HeroBackground({ videoSrc }: HeroBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    const onCanPlay = () => setVideoReady(true);
    video.addEventListener("canplay", onCanPlay);
    return () => video.removeEventListener("canplay", onCanPlay);
  }, [videoSrc]);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Animated gradient — always visible, acts as poster when no video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(-45deg, #0f172a 0%, #1e1b4b 30%, #0c1a2e 60%, #1a0f2e 85%, #0f172a 100%)",
          backgroundSize: "400% 400%",
          animation: "gradient-shift 14s ease infinite",
        }}
      />

      {/* Soft aurora blobs */}
      <div
        className="absolute -top-1/4 -left-1/4 w-3/4 h-3/4 rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #4f46e5 0%, transparent 70%)",
          animation: "aurora 18s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 rounded-full opacity-15 blur-3xl"
        style={{
          background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
          animation: "aurora 22s ease-in-out infinite reverse",
        }}
      />

      {/* Video layer — fades in once loaded */}
      {videoSrc && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            opacity: videoReady ? 1 : 0,
            transition: "opacity 1.2s ease",
          }}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {/* Dark overlay — keeps text readable */}
      <div className="absolute inset-0 bg-slate-900/65" />
    </div>
  );
}
