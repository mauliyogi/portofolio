import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { profile } from "./data";

function smoothScroll(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith("#")) return;
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
}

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
  const location = useLocation();
  const contactHref = location.pathname === "/" ? "#contact" : "/#contact";
  const handleContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (contactHref === "#contact") smoothScroll(e, "#contact");
  };
  return (
    <>
      <ScrollToTop />
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <nav className="flex gap-6 text-sm">
            <Link to="/">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/notes">Notes</Link>
          </nav>
          <div className="flex gap-2">
            <a
              className="px-3 py-1 rounded border border-neutral-900 bg-neutral-900 text-white text-sm"
              href={profile.links.cv || "#contact"}
            >
              Download CV
            </a>
            <a
              className="px-3 py-1 rounded border border-neutral-900 text-sm"
              href={contactHref}
              onClick={handleContact}
            >
              Contact
            </a>
          </div>
        </div>
      </header>
      <Outlet />
    </>
  );
}
