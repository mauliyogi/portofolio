import React from "react";
import { motion } from "framer-motion";
import { posts } from "../data";
import { slideUp, slideUpFast, fadeIn } from "../ui/anim";
import TiltCard from "../ui/tilt";
import { useLocation, Link } from "react-router-dom";

export default function BlogPage() {
  const location = useLocation();
  const q = new URLSearchParams(location.search).get("q")?.toLowerCase() || "";
  const list = posts
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((p) => !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));

  return (
    <main className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Blog" />
        <p className="mt-3 text-neutral-700 dark:text-neutral-300 max-w-3xl">
          Notes about projects, operations, GIS analysis, and the tools I build.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 items-stretch">
          {list.map((p) => (
            <Link key={p.id} to={`/blog/${p.id}`} className="group h-full">
              <TiltCard className="h-full rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
                <motion.article
                  className="h-full flex flex-col"
                  variants={slideUpFast}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div className="text-xs text-neutral-500">{new Date(p.date).toLocaleDateString()}</div>
                  <div className="mt-1 font-medium text-lg tracking-tight group-hover:underline group-hover:text-[var(--accent)] underline-offset-4">{p.title}</div>
                  <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
                    {p.excerpt}
                  </p>
                  <div className="mt-auto pt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Link key={t} to={`/search?q=${encodeURIComponent(t)}`} className="px-2 py-1 rounded-full text-[10px] border border-[var(--accent)] text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.08)]">
                        {t}
                      </Link>
                    ))}
                  </div>
                </motion.article>
              </TiltCard>
            </Link>
          ))}
        </div>
        {q && list.length === 0 && (
          <p className="mt-6 text-sm text-neutral-500">No posts match “{q}”.</p>
        )}
      </motion.div>
    </main>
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
