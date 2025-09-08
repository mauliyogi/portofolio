import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Markdown({ content }: { content: string }) {
  return (
    <div className="prose prose-neutral dark:prose-invert prose-a:text-[var(--accent)] hover:prose-a:underline prose-img:rounded-xl prose-hr:my-8 prose-headings:font-semibold prose-headings:tracking-tight">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
