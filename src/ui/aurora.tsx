import React from "react";
import { motion } from "framer-motion";

export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Blob left="-20%" top="-10%" size={420} color="rgba(99,102,241,0.22)" delay={0} />
      <Blob left="70%" top="-15%" size={360} color="rgba(16,185,129,0.18)" delay={1.2} />
      <Blob left="40%" top="60%" size={520} color="rgba(244,63,94,0.14)" delay={0.6} />
    </div>
  );
}

function Blob({ left, top, size, color, delay = 0 }: { left: string; top: string; size: number; color: string; delay?: number }) {
  return (
    <motion.div
      initial={{ y: 0, scale: 0.98 }}
      animate={{ y: [0, 24, 0], scale: [0.98, 1.04, 0.98], rotate: [0, 3, -2, 0] }}
      transition={{ duration: 12, ease: 'easeInOut', repeat: Infinity, delay }}
      style={{ width: size, height: size, background: color, left, top }}
      className="absolute rounded-full blur-3xl"
    />
  );
}
