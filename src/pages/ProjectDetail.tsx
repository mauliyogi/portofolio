import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { projects } from "../data";
import { motion } from "framer-motion";
import { slideUp, slideUpFast, fadeIn } from "../ui/anim";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  if (!project) return <Navigate to="/projects" replace />;
  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto max-w-3xl px-4">
        <Link to="/projects" className="text-sm underline underline-offset-4 text-[var(--accent)]">← Back to projects</Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{project.title}</h1>
        <p className="mt-1 text-sm text-neutral-500">{project.tag} {project.status ? `• ${project.status}` : ''}</p>
        <div className="mt-6 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
          <div className="w-full aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900" />
        </div>
        <p className="mt-6 text-neutral-800 dark:text-neutral-200 leading-relaxed">{project.description}</p>
        {project.details && <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{project.details}</p>}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t, i) => (
            <Link key={i} to={`/search?q=${encodeURIComponent(t)}`} className="px-2 py-1 rounded-full text-[10px] border border-[var(--accent)] text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.08)]">{t}</Link>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
