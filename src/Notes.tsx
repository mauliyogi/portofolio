import React from "react";
import { Link } from "react-router-dom";
import { notes, profile } from "./data";

export default function Notes() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold mb-6">Notes</h1>
      <div className="grid gap-6">
        {notes.map((n: any) => (
          <div key={n.title} className="border border-neutral-200 rounded-lg p-4 space-y-2">
            <h2 className="text-xl font-semibold">{n.title}</h2>
            <p className="text-sm text-neutral-700">{n.summary}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              {n.tags.map((t: string) => (
                <span key={t} className="px-2 py-0.5 bg-neutral-100 rounded-full">
                  {t}
                </span>
              ))}
            </div>
            <div className="text-xs text-neutral-500">{n.date} • 5-min read</div>
            <div className="flex gap-2 pt-2">
              <Link to="/projects" className="px-3 py-1 rounded border border-neutral-900 text-sm">
                See project
              </Link>
              <a
                href={profile.links.cv || "/#contact"}
                className="px-3 py-1 rounded border border-neutral-900 bg-neutral-900 text-white text-sm"
              >
                Download CV
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
