import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { slideUp } from "../ui/anim";

export default function NotFoundPage() {
  return (
    <main className="py-20">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mx-auto max-w-3xl px-4 text-center"
      >
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-3 text-neutral-700 dark:text-neutral-300">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]"
          >
            Go home
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]"
          >
            Browse projects
          </Link>
        </div>
      </motion.div>
    </main>
  );
}

