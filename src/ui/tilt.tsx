import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function TiltCard({ children, intensity = 8, className = "" }: { children: React.ReactNode; intensity?: number; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useTransform(y, [-1, 1], [intensity, -intensity]);
  const ry = useTransform(x, [-1, 1], [-intensity, intensity]);
  const srx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width; // 0..1
    const py = (e.clientY - r.top) / r.height; // 0..1
    x.set(px * 2 - 1);
    y.set(py * 2 - 1);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx as any, rotateY: sry as any, transformStyle: 'preserve-3d' }}
      className={className}
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

