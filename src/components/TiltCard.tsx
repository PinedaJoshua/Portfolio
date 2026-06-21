"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  useCallback,
  useEffect,
} from "react";

/* ─── Context ─────────────────────────────────────────────────────────────── */

interface TiltState {
  tiltX: number;
  tiltY: number;
  isHovered: boolean;
}

const TiltContext = createContext<TiltState>({
  tiltX: 0,
  tiltY: 0,
  isHovered: false,
});

export function useTilt() {
  return useContext(TiltContext);
}

/* ─── Component ───────────────────────────────────────────────────────────── */

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export default function TiltCard({
  children,
  className = "",
  maxTilt = 10,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const isTouchRef = useRef(false);

  const [state, setState] = useState<TiltState & { glowX: number; glowY: number }>({
    tiltX: 0,
    tiltY: 0,
    glowX: 50,
    glowY: 50,
    isHovered: false,
  });

  useEffect(() => {
    isTouchRef.current = window.matchMedia("(hover: none)").matches;
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouchRef.current || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const xPct = (e.clientX - rect.left) / rect.width;
      const yPct = (e.clientY - rect.top) / rect.height;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setState({
          tiltX: (0.5 - yPct) * maxTilt * 2,
          tiltY: (xPct - 0.5) * maxTilt * 2,
          glowX: xPct * 100,
          glowY: yPct * 100,
          isHovered: true,
        });
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    if (isTouchRef.current) return;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setState((prev) => ({ ...prev, tiltX: 0, tiltY: 0, isHovered: false }));
    });
  }, []);

  const { tiltX, tiltY, glowX, glowY, isHovered } = state;

  const easeOut = "0.65s cubic-bezier(0.23, 1, 0.32, 1)";
  const easeIn  = "0.08s linear";
  const ease    = isHovered ? easeIn : easeOut;

  return (
    <TiltContext value={{ tiltX, tiltY, isHovered }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative ${className}`}
        style={{
          transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${isHovered ? 1.025 : 1})`,
          transition: `transform ${ease}`,
          willChange: "transform",
        }}
      >
        {children}

        {/* Cursor glow — rendered after children so it paints on top */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(99,102,241,0.22) 0%, transparent 60%)`,
            opacity: isHovered ? 1 : 0,
            transition: `opacity ${ease}`,
          }}
        />
      </div>
    </TiltContext>
  );
}
