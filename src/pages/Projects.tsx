import React from "react";
import { motion } from "framer-motion";
import { allProjects } from "../lib/content";
import { slideUp, fadeIn, staggerContainer, staggerItem } from "../ui/anim";
import TiltCard from "../ui/tilt";
import { Link, useNavigate } from "react-router-dom";

export default function ProjectsPage() {
  const nav = useNavigate();
  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="show" animate="show" className="mx-auto max-w-6xl px-4">
        <SectionHeader title="Projects" />
        <p className="mt-3 text-neutral-700 dark:text-neutral-300 max-w-3xl">
          A description and the full list of my builds — hardware and software — focused on mapping throughput.
        </p>
        <motion.div
          variants={staggerContainer(0.05)}
          initial="hidden"
          animate="show"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 items-stretch"
        >
          {allProjects.map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="group h-full">
              <TiltCard className="h-full rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/60 overflow-hidden">
                <motion.div className="h-full flex flex-col" variants={staggerItem} initial="hidden" animate="show">
                  <ProjectCover id={p.id} title={p.title} cover={p.cover} />
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="text-xs uppercase tracking-wide text-[var(--accent)]">{p.tag}</div>
                      {p.status && (
                        <span className="text-[10px] px-2 py-1 rounded-full border border-[var(--accent)] text-[var(--accent)]">{p.status}</span>
                      )}
                    </div>
                    <div className="mt-1 font-medium text-lg tracking-tight group-hover:underline group-hover:text-[var(--accent)] underline-offset-4">{p.title}</div>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300 flex-1">{p.summary}</p>
                    {p.details && <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{p.details}</p>}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(p.stack || []).map((t, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            nav(`/search?q=${encodeURIComponent(t)}`);
                          }}
                          className="px-2 py-1 rounded-full text-[10px] border border-[var(--accent)] text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.08)]"
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}

function ProjectCover({ id, title, cover }: { id: string; title: string; cover?: string }) {
  if (cover) {
    return (
      <div className="w-full aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900">
        <img src={cover} alt={title} className="w-full h-full object-cover" loading="lazy" />
      </div>
    );
  }
  const svg = encodeURIComponent(`
    <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='630'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#0ea5e9'/>
          <stop offset='100%' stop-color='#22c55e'/>
        </linearGradient>
      </defs>
      <rect width='1200' height='630' fill='url(#g)'/>
      <text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='48' fill='rgba(255,255,255,0.9)'>${title.replace(/&/g, '&amp;')}</text>
    </svg>`);
  return (
    <div className="w-full aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900">
      <img
        src={`data:image/svg+xml;utf8,${svg}`}
        alt={title}
        className="w-full h-full object-cover opacity-90"
        loading="lazy"
      />
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="show" className="relative">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <span className="block h-px w-24 bg-[var(--accent)] mt-1" />
    </motion.div>
  );
}
