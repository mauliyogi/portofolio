import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { getPostById } from "../lib/content";
import Markdown from "../components/Markdown";
import { motion } from "framer-motion";
import { slideUp } from "../ui/anim";

export default function PostDetailPage() {
  const { id } = useParams();
  const post = id ? getPostById(id) : undefined;
  if (!post) return <Navigate to="/blog" replace />;
  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="show" animate="show" className="mx-auto max-w-3xl px-4">
        <Link to="/blog" className="text-sm underline underline-offset-4 text-[var(--accent)]">← Back to blog</Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{post.title}</h1>
        <div className="text-xs text-neutral-500">{new Date(post.date).toLocaleDateString()}</div>
        <div className="mt-6">
          <Markdown content={post.content} />
        </div>
      </motion.div>
    </main>
  );
}
