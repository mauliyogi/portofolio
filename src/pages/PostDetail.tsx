import React from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { posts } from "../data";
import { motion } from "framer-motion";
import { slideUp, fadeIn } from "../ui/anim";
import { marked } from "marked";
import DOMPurify from "dompurify";

export default function PostDetailPage() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === id);
  if (!post) return <Navigate to="/blog" replace />;
  const [html, setHtml] = React.useState<string | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(`/content/posts/${post.id}.md`, { cache: "no-store" });
        if (!res.ok) throw new Error("not found");
        const text = await res.text();
        // Strip frontmatter if present
        const content = text.replace(/^---[\s\S]*?---\s*/, "").trim();
        const parsed = marked.parse(content) as string;
        const safe = DOMPurify.sanitize(parsed, { USE_PROFILES: { html: true } });
        if (!cancelled) setHtml(safe);
      } catch {
        if (!cancelled) setHtml(null);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [post.id]);
  return (
    <main className="py-16">
      <motion.div variants={slideUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto max-w-3xl px-4">
        <Link to="/blog" className="text-sm underline underline-offset-4 text-[var(--accent)]">← Back to blog</Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">{post.title}</h1>
        <div className="text-xs text-neutral-500">{new Date(post.date).toLocaleDateString()}</div>
        {html ? (
          <article className="prose prose-neutral dark:prose-invert max-w-none mt-6" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <article className="prose prose-neutral dark:prose-invert max-w-none mt-6">
            <p>{post.excerpt}</p>
            {loaded && <p>Full article not added yet.</p>}
          </article>
        )}
      </motion.div>
    </main>
  );
}
