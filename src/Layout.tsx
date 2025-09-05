import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "./data";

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
  const location = useLocation();
  const contactHref = location.pathname === "/" ? "#contact" : "/#contact";
  const handleContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (contactHref === "#contact") {
      e.preventDefault();
      const el = document.querySelector("#contact");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <>
      <ScrollToTop />
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <motion.div style={{ width }} className="h-0.5 bg-neutral-900" />
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold">
            {profile.name}
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/notes">Notes</Link>
            <a href={contactHref} onClick={handleContact}>
              Contact
            </a>
            <a
              href={profile.links.cv || "#"}
              className="px-3 py-1 rounded border border-neutral-900 bg-neutral-900 text-white"
            >
              Download CV
            </a>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  );
}
