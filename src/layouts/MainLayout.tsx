import React, { useEffect } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Noise } from "../ui/effects";
// Removed 3D particles for a cleaner theme
import { GridBG } from "../ui/effects";
import BackToTop from "../components/BackToTop";
import { getInitialTheme, applyTheme } from "../ui/theme";

export default function MainLayout() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    // Initialize theme from saved/system preference
    applyTheme(getInitialTheme());
  }, []);
  const location = useLocation();
  return (
    <MotionConfig reducedMotion="never">
      <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen flex flex-col transition-colors duration-300 relative">
        <Noise />
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
          <GridBG />
        </div>
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.18, ease: "easeIn" } }}
              className="flex-1"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
          <Footer />
        </div>
        {/* Grid highlight is handled inside GridBG; cursor spotlight removed */}
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
