import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function GridBG() {
  const [pos, setPos] = React.useState({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  const gridPattern = {
    backgroundImage:
      "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
    backgroundSize: "48px 48px",
  } as const;
  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `radial-gradient(220px 220px at ${pos.x}px ${pos.y}px, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 65%)`,
    maskImage: `radial-gradient(220px 220px at ${pos.x}px ${pos.y}px, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 65%)`,
  };
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {/* Base faint grid */}
      <div className="absolute inset-0 opacity-[0.06]" style={gridPattern} />
      {/* Highlighted grid, masked to cursor area only */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ ...gridPattern, color: "var(--accent)", ...maskStyle }}
      />
      <div className="sr-only">decorative grid</div>
    </div>
  );
}

export function Noise() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 mix-blend-soft-light opacity-[0.06]"
      style={{ backgroundImage: `url('data:image/svg+xml;utf8,${encodeURIComponent(generateNoiseSVG())}')` }}
    />
  );
}

function generateNoiseSVG() {
  const seed = 9;
  const rects = new Array(80)
    .fill(0)
    .map(
      (_: any, i: number) =>
        `<rect x="${(i * 37) % 300}" y="${(i * 91) % 150}" width="2" height="2" fill="black" opacity="${
          0.03 + ((i * seed) % 7) / 100
        }"/>`
    )
    .join("");
  return `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='150'>${rects}</svg>`;
}

export function CursorSpotlight() {
  const r = 160;
  const [pos, setPos] = React.useState({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 transition"
      style={{
        // Keep this very subtle since the grid now carries the highlight
        background: `radial-gradient(${r}px ${r}px at ${pos.x}px ${pos.y}px, rgba(0,0,0,0.03), transparent 60%)`,
      }}
    />
  );
}

export function Magnetic({ children, strength = 14, radius = 80 }: { children: React.ReactNode; strength?: number; radius?: number }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 } as any);
  const sy = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 } as any);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    if (prefersReduced) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const within = dist < radius;
    if (!within) {
      (x as any).set(0);
      (y as any).set(0);
      return;
    }
    const ratio = 1 - dist / radius;
    (x as any).set(((dx / dist) || 0) * strength * ratio);
    (y as any).set(((dy / dist) || 0) * strength * ratio);
  }

  function onLeave() {
    (x as any).set(0);
    (y as any).set(0);
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      <motion.div style={{ x: sx as any, y: sy as any }}>{children}</motion.div>
    </div>
  );
}
