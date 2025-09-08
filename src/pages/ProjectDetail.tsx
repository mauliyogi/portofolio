import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { getProjectById } from "../lib/content";
import Markdown from "../components/Markdown";
import { motion } from "framer-motion";
import { slideUp } from "../ui/anim";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const project = id ? getProjectById(id) : undefined;
  if (!project) return <Navigate to="/projects" replace />;
  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="show" animate="show" className="mx-auto max-w-3xl px-4">
        <Link to="/projects" className="text-sm underline underline-offset-4 text-[var(--accent)]">← Back to projects</Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{project.title}</h1>
        <p className="mt-1 text-sm text-neutral-500">{project.tag}{project.status ? ` · ${project.status}` : ''}</p>
        <div className="mt-6 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800">
          {project.cover ? (
            <img src={project.cover} alt={project.title} className="w-full aspect-[1200/630] object-cover" loading="lazy" />
          ) : (
            <div className="w-full aspect-[1200/630] bg-neutral-100 dark:bg-neutral-900" />
          )}
        </div>
        {project.summary && <p className="mt-6 text-neutral-800 dark:text-neutral-200 leading-relaxed">{project.summary}</p>}
        {project.details && <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{project.details}</p>}
        <div className="mt-6">
          <Markdown content={project.content} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {(project.stack || []).map((t, i) => (
            <Link key={i} to={`/search?q=${encodeURIComponent(t)}`} className="px-2 py-1 rounded-full text-[10px] border border-[var(--accent)] text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.08)]">{t}</Link>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
