// This page reuses the original portfolio content from App.tsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Mail, Linkedin, MapPin, Phone, Github, Sparkles, Download, Check } from "lucide-react";
import { profile as profileBase, experiences, education, certifications } from "../data";
import { slideUp, slideUpFast, fadeIn } from "../ui/anim";
import TiltCard from "../ui/tilt";

export default function AboutPage() {
  const profile = profileBase;
  return (
    <main className="pb-12">
      <AboutHero profile={profile} />
      <RoleCard />
      <ExperienceCards />
      <EducationCards />
      <CertificationCards />
      <Contact profile={profile} />
    </main>
  );
}

function AboutHero({ profile }: { profile: typeof profileBase }) {
  return (
    <section className="pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[auto,1fr] gap-8 items-center">
          <motion.img
            src={profile.avatarUrl}
            alt={`${profile.name} avatar`}
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-56 md:h-56 rounded-3xl ring-1 ring-neutral-200 dark:ring-neutral-800 object-cover shadow-sm"
            loading="eager"
          />
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">About Me</h1>
            <p className="mt-4 max-w-3xl text-neutral-700 dark:text-neutral-300 leading-relaxed">{profile.story || profile.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={profile.links.cv || "#contact"} download className="inline-flex items-center gap-2 rounded-2xl border border-neutral-900 bg-neutral-900 text-white px-4 py-2 hover:opacity-90">
                <Download size={16} /> Download CV
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border border-[var(--accent)] text-[var(--accent)] px-4 py-2 hover:bg-[rgba(var(--accent-rgb),0.08)]">
                <Sparkles size={16} /> Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoleCard() {
  const exp = experiences[0];
  if (!exp) return null;
  return (
    <section className="py-12">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Latest Role" subtitle="Here’s what I’m focused on right now. It covers the problems I work on each week, the tools I use, and the improvements I’m aiming for." />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <TiltCard className="sm:col-span-2 md:col-span-2 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
            <motion.div variants={slideUpFast}>
              <h3 className="font-medium text-lg">
                {exp.role} · {exp.company}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {exp.location} • {exp.start} — {exp.end}
              </p>
              {exp.description && (
                <p className="mt-3 text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">{exp.description}</p>
              )}
              <ul className="mt-4 space-y-2">
                {(exp.bullets || []).map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-neutral-800 dark:text-neutral-200">
                    <Check size={16} className="mt-0.5" /> {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          </TiltCard>
          <TiltCard className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
            <motion.div variants={slideUpFast}>
              {exp.stack && (
                <>
                  <div className="text-sm font-medium">Toolchain</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {exp.stack.map((s, i) => (
                      <Link
                        key={i}
                        to={`/search?q=${encodeURIComponent(s)}`}
                        className="px-2 py-1 rounded-full text-xs border border-[var(--accent)] text-[var(--accent)] hover:bg-[rgba(var(--accent-rgb),0.08)]"
                      >
                        {s}
                      </Link>
                    ))}
                  </div>
                </>
              )}
              {exp.impact && (
                <>
                  <div className="mt-4 text-sm font-medium">Impact</div>
                  <ul className="mt-2 space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
                    {exp.impact.map((s, i) => (
                      <li key={i} className="flex gap-2">
                        <Check size={14} className="mt-0.5" /> {s}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </motion.div>
          </TiltCard>
        </div>
      </motion.div>
    </section>
  );
}

function ExperienceCards() {
  const past = experiences.slice(1);
  if (!past.length) return null;
  return (
    <section className="py-12">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Experience" subtitle="Highlights from past roles written in plain language. I note what I owned, how I worked with others, and the results that mattered." />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
          {past.map((exp, idx) => (
            <TiltCard
              key={idx}
              className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60 backdrop-blur"
            >
              <motion.div variants={slideUpFast} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <div className="font-medium">
                    {exp.role} <span className="text-neutral-500">· {exp.company}</span>
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">{exp.location}</div>
                </div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  {exp.start} — {exp.end}
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {(exp.bullets || []).map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-neutral-800 dark:text-neutral-200">
                    <Check size={16} className="mt-0.5" /> {b}
                  </li>
                ))}
              </ul>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function EducationCards() {
  if (!education.length) return null;
  return (
    <section className="py-12">
      <motion.div variants={slideUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto max-w-6xl px-4">
        <SectionHeader title="Education" subtitle="The schools and programs that built my foundation. I include the subjects that shaped how I think." />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
          {education.map((ed, i) => (
            <TiltCard key={i} className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
              <motion.div variants={slideUpFast} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
              <div className="font-medium">{ed.school}</div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">{ed.degree}</div>
              <div className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {ed.start} — {ed.end}
              </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function CertificationCards() {
  if (!certifications.length) return null;
  return (
    <section className="py-12">
      <motion.div variants={slideUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="mx-auto max-w-6xl px-4">
        <SectionHeader title="Certifications" subtitle="Certificates and licenses I keep currently." />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
          {certifications.map((c, i) => (
            <TiltCard key={i} className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white/70 dark:bg-neutral-900/60 backdrop-blur">
              <motion.div variants={slideUpFast} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Issued {c.issued}</div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Contact({ profile }: { profile: typeof profileBase }) {
  const hasEndpoint = Boolean((profile as any)?.links?.contactForm);
  const action = hasEndpoint ? (profile as any).links.contactForm : `mailto:${profile.links.email}`;
  const location = (experiences[0] && experiences[0].location) || undefined;
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pt-8 pb-8">
      <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6">
        <div className="text-xl font-semibold">Contact</div>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="space-y-3 text-sm">
            <p className="text-neutral-600 dark:text-neutral-400">Email works best — I usually get back within a day or two.</p>
            <p className="flex items-center gap-2">
              <Mail size={14} />
              <a className="text-[var(--accent)] hover:underline underline-offset-4" href={`mailto:${profile.links.email}`}>Email</a>
            </p>
            {profile.links.linkedin && (
              <p className="flex items-center gap-2">
                <Linkedin size={14} />
                <a className="text-[var(--accent)] hover:underline underline-offset-4" href={profile.links.linkedin}>LinkedIn</a>
              </p>
            )}
            {profile.links.github && (
              <p className="flex items-center gap-2">
                <Github size={14} />
                <a className="text-[var(--accent)] hover:underline underline-offset-4" href={profile.links.github}>GitHub</a>
              </p>
            )}
            {location && (
              <p className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                <MapPin size={14} /> {location}
              </p>
            )}
          </div>
          <TiltCard className="bg-white/70 dark:bg-neutral-900/60 backdrop-blur rounded-3xl">
            <form className="space-y-3 p-3" action={action} method={hasEndpoint ? "POST" : "post"} encType={hasEndpoint ? "application/x-www-form-urlencoded" : "text/plain"}>
              {hasEndpoint && (
                <>
                  <input type="hidden" name="_subject" value="Portfolio contact" />
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
                </>
              )}
              <input placeholder="Your name" name="name" required className="w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:focus:ring-neutral-800" />
              <input placeholder="Your email" name="email" type="email" required className="w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:focus:ring-neutral-800" />
              <input placeholder="Subject (optional)" name="subject" className="w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:focus:ring-neutral-800" />
              <textarea placeholder="Message" name="message" required className="w-full h-28 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-neutral-300 dark:focus:ring-neutral-800" />
              <button type="submit" className="rounded-2xl px-5 py-2 border border-[var(--accent)] text-[var(--accent)] bg-[rgba(var(--accent-rgb),0.06)] hover:bg-[rgba(var(--accent-rgb),0.12)] inline-flex items-center gap-2">
                <Sparkles size={16} /> Send
              </button>
              {!hasEndpoint && (<p className="text-xs text-neutral-500">Note: This form uses a mailto link. Your email client will open to send the message.</p>
              )}
            </form>
          </TiltCard>
        </div>
      </motion.div>
    </section>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <span className="block h-px w-24 bg-[var(--accent)] mt-1" />
      {subtitle && (
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 max-w-2xl">{subtitle}</p>
      )}
    </motion.div>
  );
}
