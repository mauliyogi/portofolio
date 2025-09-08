import React, { useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, SunMoon, Menu, X } from "lucide-react";
import { toggleTheme, getInitialTheme } from "../ui/theme";

export function Header() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [query, setQuery] = React.useState("");
  const nav = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const qp = new URLSearchParams(location.search).get("q") || "";
    setQuery(qp);
  }, [location.search]);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    nav(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  const [isDark, setIsDark] = React.useState<boolean>(() => typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false);
  useEffect(() => {
    setIsDark(getInitialTheme() === 'dark');
  }, []);
  function onToggleTheme() {
    const next = toggleTheme();
    setIsDark(next === 'dark');
  }

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") document.documentElement.classList.add("dark");
  }, []);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  useEffect(() => {
    // Close menu on route change
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/85 dark:bg-neutral-950/80 backdrop-blur border-b border-neutral-200 dark:border-neutral-800">
      <motion.div style={{ width }} className="h-0.5 bg-[var(--accent)]" />
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="group font-semibold text-xs md:text-sm lowercase transition-all"
            aria-label="mauliyogi.space"
          >
            <span className="inline-flex items-baseline">
              <span>m</span>
              {/* auli emerges between m and y */}
              <span className="overflow-hidden max-w-0 group-hover:max-w-[6ch] transition-[max-width] duration-500 ease-out">
                <span className="inline-block -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">auli</span>
              </span>
              <span>y</span>
              {/* ogi emerges between y and .space */}
              <span className="overflow-hidden max-w-0 group-hover:max-w-[4ch] transition-[max-width] duration-500 ease-out delay-75">
                <span className="inline-block translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out delay-75">ogi</span>
              </span>
              <span className="ml-0.5">.space</span>
            </span>
          </Link>
          <nav className="hidden sm:flex items-center gap-4 text-sm text-neutral-700 dark:text-neutral-300">
            <NavLink to="/projects">projects</NavLink>
            <NavLink to="/blog">blog</NavLink>
            <NavLink to="/about">about</NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <form onSubmit={onSearch} className="hidden md:flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 px-3 py-1.5">
            <Search size={16} className="text-neutral-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="search posts"
              className="bg-transparent outline-none text-sm text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400"
            />
          </form>
          <motion.button
            onClick={onToggleTheme}
            className="rounded-full border border-neutral-200 dark:border-neutral-800 px-2.5 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-900"
            whileTap={{ scale: 0.9, rotate: isDark ? -180 : 180 }}
            aria-label="Toggle theme"
          >
            <SunMoon size={16} />
          </motion.button>
          <button
            className="sm:hidden rounded-full border border-neutral-200 dark:border-neutral-800 px-2.5 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-900"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="sm:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-950/90 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-2 text-sm lowercase">
            <Link className="py-2" to="/projects">projects</Link>
            <Link className="py-2" to="/blog">blog</Link>
            <Link className="py-2" to="/about">about</Link>
            <form onSubmit={onSearch} className="mt-2 flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-900/60 px-3 py-1.5">
              <Search size={16} className="text-neutral-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="search posts"
                className="bg-transparent outline-none text-sm text-neutral-800 dark:text-neutral-200 placeholder:text-neutral-400 w-full"
              />
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} className={`lowercase hover:underline underline-offset-4 ${active ? "font-medium text-[var(--accent)]" : ""}`}>
      {children}
    </Link>
  );
}
