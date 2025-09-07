import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { posts } from "../data";
import { motion } from "framer-motion";
import { slideUp, fadeIn } from "../ui/anim";

export default function PostDetailPage() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);
  if (!post) return <Navigate to="/blog" replace />;
  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto max-w-3xl px-4">
        <Link to="/blog" className="text-sm underline underline-offset-4 text-[var(--accent)]">← Back to blog</Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{post.title}</h1>
        <div className="text-xs text-neutral-500">{new Date(post.date).toLocaleDateString()}</div>
        <article className="prose prose-neutral dark:prose-invert max-w-none mt-6">
          <p>{post.excerpt}</p>
          <p>Coming soon: full article content.</p>
        </article>
      </motion.div>
    </main>
  );
}
