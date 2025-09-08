import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "../data";
import { allProjects, allPosts } from "../lib/content";
import { Magnetic } from "../ui/effects";
import TiltCard from "../ui/tilt";
import { slideUp, fadeIn, staggerContainer, staggerItem, inViewViewport } from "../ui/anim";
import { Link, useNavigate } from "react-router-dom";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Highlights />
      <BlogGrid />
    </main>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref as any, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -20]);
  return (
    <section ref={ref} className="relative overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <motion.h1 style={{ y: y as any }} className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
          welcome to my space
        </motion.h1>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300 max-w-3xl mx-auto">
          this is my space for UAV & GIS work: projects, tools/scripts that cut time, and notes from the field.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Magnetic>
            <Link className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]" to="/projects">
              Explore Projects
            </Link>
          </Magnetic>
          <Magnetic>
            <Link className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]" to="/blog">
              Read the Blog
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

function MasonrySkills() {
  if (!profile.skills?.length) return null;
  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2">
        {profile.skills.map((s, i) => (
          <motion.span
            key={i}
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="px-2 py-1 rounded-full text-[11px] border border-[var(--accent)] text-[var(--accent)] bg-transparent hover:bg-[rgba(var(--accent-rgb),0.08)]"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function Highlights() {
  const nav = useNavigate();
  const picks = allProjects.filter((p) => ["fixed-wing", "spraying-drone", "bulk-qr"].includes(p.id));
  return (
    <section className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Project Highlights" />
        <p className="mt-3 text-neutral-700 dark:text-neutral-300 max-w-3xl">
          A few things I've built — hardware and software — with emphasis on reliable ops and automation.
        </p>
        <motion.div
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="show"
          viewport={inViewViewport}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 items-stretch"
        >
          {picks.map((p) => (
            <Link key={p.id} to={`/projects/${p.id}`} className="group h-full">
              <TiltCard className="h-full rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60">
                <motion.div
                  className="h-full flex flex-col"
                  variants={staggerItem}
                  initial="hidden"
                  whileInView="show"
                  viewport={inViewViewport}
                >
                  <ProjectCover id={p.id} title={p.title} cover={p.cover} />
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-xs uppercase tracking-wide text-neutral-500">{p.tag}</div>
                    {p.status && (
                      <span className="text-[10px] px-2 py-1 rounded-full border border-[var(--accent)] text-[var(--accent)]">
                        {p.status}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 font-medium text-lg tracking-tight group-hover:underline group-hover:text-[var(--accent)] underline-offset-4">{p.title}</div>
                  <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{p.summary}</p>
                  {p.details && (
                    <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{p.details}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2 mt-auto">
                    {p.stack.map((t, idx) => (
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
                </motion.div>
              </TiltCard>
            </Link>
          ))}
        </motion.div>
        <div className="mt-6 flex justify-center">
          <Link className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]" to="/projects">
            See more projects
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

function ProjectCover({ id, title, cover }: { id: string; title: string; cover?: string }) {
  if (cover) {
    return (
      <div className="-mx-6 -mt-6 mb-4 w-[calc(100%+3rem)] aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900">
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
    <div className="-mx-6 -mt-6 mb-4 w-[calc(100%+3rem)] aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900">
      <img
        src={`data:image/svg+xml;utf8,${svg}`}
        alt={title}
        className="w-full h-full object-cover opacity-90"
        loading="lazy"
      />
    </div>
  );
}

function BlogGrid() {
  const grid = allPosts.slice(0, 6);
  return (
    <section className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Latest Posts" />
        <p className="mt-3 text-neutral-700 dark:text-neutral-300 max-w-3xl">
          Notes on experience, problems I've solved, and experiments.
        </p>
        <motion.div
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="show"
          viewport={inViewViewport}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 items-stretch"
        >
          {grid.map((p) => (
            <Link key={p.id} to={`/blog/${p.id}`} className="group h-full">
              <TiltCard className="h-full rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60">
                <motion.div
                  className="h-full flex flex-col"
                  variants={staggerItem}
                  initial="hidden"
                  whileInView="show"
                  viewport={inViewViewport}
                >
                  <div className="text-xs text-neutral-500">{new Date(p.date).toLocaleDateString()}</div>
                  <div className="mt-1 font-medium group-hover:underline group-hover:text-[var(--accent)] underline-offset-4">{p.title}</div>
                  <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{p.excerpt}</p>
                  <div className="mt-auto pt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="px-2 py-1 rounded-full text-[10px] border border-[var(--accent)] text-[var(--accent)]">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </TiltCard>
            </Link>
          ))}
        </motion.div>
        <div className="mt-6 flex justify-center">
          <Link className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]" to="/blog">
            View all posts
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <span className="block h-px w-24 bg-[var(--accent)] mt-1" />
    </motion.div>
  );
}
