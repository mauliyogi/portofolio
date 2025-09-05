import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, SunMoon } from "lucide-react";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function Layout() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <>
      <ScrollToTop />
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <motion.div style={{ width }} className="h-0.5 bg-neutral-900" />
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <input
              type="search"
              placeholder="Search posts"
              aria-label="Search posts"
              className="px-2 py-1 border rounded-l"
            />
            <button
              type="button"
              aria-label="Start search"
              className="px-2 py-1 border border-l-0 rounded-r"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/projects">Project</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/">About</Link>
            <button
              type="button"
              aria-label="Toggle theme"
              className="p-2 border rounded"
            >
              <SunMoon className="w-4 h-4" />
            </button>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  );
}
