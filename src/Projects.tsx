import React, { useState } from "react";
import { builds, profile } from "./data";

const filters = ["All", "Shipped", "In Progress"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? builds : builds.filter((b: any) => b.status === filter);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-semibold mb-6">Projects</h1>
      <div className="flex gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded border text-sm ${filter === f ? "bg-neutral-900 text-white" : "bg-white"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-6">
        {list.map((b: any) => (
          <div key={b.title} className="border border-neutral-200 rounded-lg p-4 flex gap-4">
            <div className="w-24 h-24 bg-neutral-100 rounded-md flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{b.title}</h2>
                <span className="text-xs px-2 py-1 rounded-full border">{b.status}</span>
              </div>
              <p className="text-sm text-neutral-700">{b.description || b.problem}</p>
              <p><strong>Approach:</strong> {b.approach}</p>
              <p><strong>Impact:</strong> {b.impact}</p>
              <div className="flex gap-2 pt-2">
                <a
                  className="px-3 py-1 rounded border border-neutral-900 bg-neutral-900 text-white text-sm"
                  href={b.link || "/#contact"}
                >
                  Demo
                </a>
                <a
                  className="px-3 py-1 rounded border border-neutral-900 text-sm"
                  href={`mailto:${profile.links.email}?subject=${encodeURIComponent(b.title)}`}
                >
                  Ask
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
