import React from "react";
import { motion } from "framer-motion";
import { useLocation, Link } from "react-router-dom";
import { allProjects, allPosts } from "../lib/content";
import { slideUp, slideUpFast, fadeIn, staggerContainer, staggerItem } from "../ui/anim";
import TiltCard from "../ui/tilt";

export default function SearchPage() {
  const location = useLocation();
  const q = new URLSearchParams(location.search).get("q")?.toLowerCase() || "";
  const postResults = allPosts.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.excerpt || "").toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
  const projectResults = allProjects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.summary || "").toLowerCase().includes(q) ||
      (p.stack || []).some((t) => t.toLowerCase().includes(q))
  );

  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="show" animate="show" className="mx-auto max-w-6xl px-4">
        <SectionHeader title={`Search${q ? `: "${q}"` : ''}`} />

        <div className="mt-8">
          <h3 className="text-sm uppercase tracking-wide text-neutral-500">Projects ({projectResults.length})</h3>
          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            animate="show"
            className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 items-stretch"
          >
            {projectResults.map((p) => (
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
                    </div>
                  </motion.div>
                </TiltCard>
              </Link>
            ))}
            {projectResults.length === 0 && <p className="text-sm text-neutral-500">No projects found.</p>}
          </motion.div>
        </div>

        <div className="mt-10">
          <h3 className="text-sm uppercase tracking-wide text-neutral-500">Posts ({postResults.length})</h3>
          <motion.div
            variants={staggerContainer(0.05)}
            initial="hidden"
            animate="show"
            className="mt-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 items-stretch"
          >
            {postResults.map((p) => (
              <Link key={p.id} to={`/blog/${p.id}`} className="group h-full">
                <TiltCard className="h-full rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60">
                <motion.div className="h-full flex flex-col" variants={staggerItem} initial="hidden" animate="show">
                    <div className="text-xs text-neutral-500">{new Date(p.date).toLocaleDateString()}</div>
                    <div className="mt-1 font-medium text-lg tracking-tight group-hover:underline group-hover:text-[var(--accent)] underline-offset-4">{p.title}</div>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300 flex-1">{p.excerpt}</p>
                  </motion.div>
                </TiltCard>
              </Link>
            ))}
            {postResults.length === 0 && <p className="text-sm text-neutral-500">No posts found.</p>}
          </motion.div>
        </div>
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
          <stop offset='0%' stop-color='#a855f7'/>
          <stop offset='100%' stop-color='#06b6d4'/>
        </linearGradient>
      </defs>
      <rect width='1200' height='630' fill='url(#g)'/>
      <text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle' font-family='Arial, Helvetica, sans-serif' font-size='48' fill='rgba(255,255,255,0.9)'>${title.replace(/&/g, '&amp;')}</text>
    </svg>`);
  return (
    <div className="w-full aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900">
      <img src={`data:image/svg+xml;utf8,${svg}`} alt={title} className="w-full h-full object-cover opacity-90" loading="lazy" />
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <span className="block h-px w-24 bg-neutral-900 dark:bg-neutral-200 mt-1" />
    </motion.div>
  );
}
