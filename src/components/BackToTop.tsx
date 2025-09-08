import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <motion.button
      onClick={scrollTop}
      className="fixed right-4 sm:right-6 bottom-20 sm:bottom-6 z-40 rounded-full border border-[var(--accent)] text-[var(--accent)] bg-[rgba(var(--accent-rgb),0.06)] hover:bg-[rgba(var(--accent-rgb),0.12)] backdrop-blur px-5 py-3 text-sm"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      aria-label="Back to top"
    >
      ↑ Back to top
    </motion.button>
  );
}

