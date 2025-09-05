import React from "react";
import { Link } from "react-router-dom";
import { Download, Mail } from "lucide-react";
import { profile, builds, notes } from "./data";

export default function Landing() {
  return (
    <main className="bg-white text-neutral-900">
      <Hero />
      <Projects />
      <BlogSection />
      <SimpleFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg text-neutral-700">{profile.headline}</p>
          <p className="mt-4 text-neutral-700 leading-relaxed">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <PrimaryButton href={profile.links.cv || "#"}>
              <Download size={16} /> Download CV
            </PrimaryButton>
            <PrimaryButton href="/about#contact">
              <Mail size={16} /> Contact Me
            </PrimaryButton>
          </div>
        </div>
        <img
          src={profile.avatarUrl}
          alt={`${profile.name} avatar`}
          className="w-48 h-48 md:w-60 md:h-60 rounded-3xl ring-1 ring-neutral-200 object-cover shadow-sm md:justify-self-end"
        />
      </div>
    </section>
  );
}

function Projects() {
  const highlights = builds.filter((b) =>
    ["Mapping UAV (Fixed Wing)", "Spraying UAV (Quadcopter)", "Bulk QR Web"].includes(
      b.title
    )
  );
  return (
    <section className="py-16 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {highlights.map((p, i) => (
            <div key={i} className="border rounded-3xl p-6 bg-white">
              <div className="font-medium">{p.title}</div>
              <p className="mt-2 text-sm text-neutral-600">{p.problem}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/projects" className="underline font-medium">
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  const posts = notes.slice(0, 4);
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">Blog</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {posts.map((n, i) => (
            <div key={i} className="border rounded-3xl p-4">
              <div className="font-medium">{n.title}</div>
              <p className="mt-2 text-sm text-neutral-600">{n.summary}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/blog" className="underline font-medium">
            See more
          </Link>
        </div>
      </div>
    </section>
  );
}

function SimpleFooter() {
  return (
    <footer className="py-10 bg-neutral-100">
      <div className="mx-auto max-w-6xl px-4 text-center text-sm text-neutral-600 space-y-3">
        <div className="flex justify-center gap-4">
          <a href={`mailto:${profile.links.email}`} className="underline">
            Email
          </a>
          <a href={profile.links.linkedin} className="underline">
            LinkedIn
          </a>
          <a href={profile.links.github} className="underline">
            GitHub
          </a>
        </div>
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-2xl border border-neutral-900 bg-neutral-900 text-white px-4 py-2 hover:opacity-90"
    >
      {children}
    </a>
  );
}
