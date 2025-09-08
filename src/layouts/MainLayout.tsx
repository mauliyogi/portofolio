import React, { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "../components/Header";
import ErrorBoundary from "../components/ErrorBoundary";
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
    <MotionConfig reducedMotion="user">
      <div className="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 min-h-screen flex flex-col relative">
        <Noise />
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
          <GridBG />
        </div>
        <div className="relative z-10 flex flex-col min-h-screen">
          <Header />
          <div className="flex-1">
            <ErrorBoundary>
              <Outlet />
            </ErrorBoundary>
          </div>
          <Footer />
        </div>
        {/* Grid highlight is handled inside GridBG; cursor spotlight removed */}
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
