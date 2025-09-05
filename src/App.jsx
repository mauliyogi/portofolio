import React, { useEffect, useRef, useState } from "react";
import * as FM from "framer-motion";
import {
  Mail,
  Linkedin,
  MapPin,
  Phone,
  Globe,
  Github,
  ExternalLink,
  Check,
  Sparkles,
  MoveRight,
  Menu,
  Download,
} from "lucide-react";

// ---- Framer Motion safe adapter ----
const motion = FM?.motion || new Proxy(
  {},
  {
    get: (_t, tag) =>
      React.forwardRef(({ children, ...props }, ref) => {
        const Tag = tag;
        return (
          <Tag ref={ref} {...props}>
            {children}
          </Tag>
        );
      }),
  }
);
const useMotionValue = FM?.useMotionValue || (() => ({ set: () => {}, get: () => 0 }));
const useSpring = FM?.useSpring || ((v) => v);
const useScroll = FM?.useScroll || (() => ({ scrollYProgress: { on: () => {}, get: () => 0 } }));
const useTransform = FM?.useTransform || ((_, __, out) => (Array.isArray(out) ? out[0] : out));
const useReducedMotion = FM?.useReducedMotion || (() => false);

// ======== EDIT THIS DATA ONLY ========
const profile = {
  name: "Mauli Yogi",
  headline: "UAV Systems & GIS Automation Engineer",
  summary:
    "I design UAV + GIS workflows and code automation that replaces repetitive steps with reliable pipelines. Focus: AI-assisted coding and a robust UAV monitoring system to keep missions, processing, and deliverables fully traceable.",
  location: "Central Kalimantan, Indonesia",
  avatarUrl:
    "https://api.dicebear.com/9.x/initials/svg?seed=Mauli%20Yogi&scale=80&fontWeight=700&backgroundType=gradientLinear",
  links: {
    email: "hello@example.com",
    phone: "+62 812-0000-0000",
    linkedin: "https://www.linkedin.com/in/mauliyogi/",
    website: "https://example.com",
    github: "https://github.com/",
    cv: "#", // replace with a real file
  },
  skills: [
    "UAV Ops",
    "Aerial Mapping",
    "Orthomosaic",
    "GIS Analysis",
    "Mission Planner",
    "Agisoft Metashape",
    "ArcMap",
    "Python",
    "TypeScript",
    "Automation",
    "AI-assisted Dev",
    "Remote Sensing",
  ],
  experiences: [
    {
      role: "UAV Pilot (GIS)",
      company: "PT. Sawit Sumbermas Sarana Tbk",
      start: "2021",
      end: "Present",
      location: "Pangkalan Bun, Indonesia",
      bullets: [
        "Capture aerial imagery and video for plantation monitoring.",
        "Convert imagery to orthomosaics and decision‑ready maps.",
        "Analyze outputs to support management decisions.",
        "Assemble and maintain UAV platforms.",
        "Own spatial data QA and delivery to stakeholders.",
      ],
      stack: ["UAV", "Metashape", "ArcMap", "Mission Planner", "Python"],
      impact: [
        "Reduced geotag/import prep from hours to minutes via automation.",
        "Improved geotag accuracy by auto‑trimming off‑mission test frames.",
      ],
    },
  ],
  automationTools: [
    {
      title: "Batch Geotagger",
      stack: ["Python", "Standalone EXE"],
      status: "Shipped",
      problem: "Manual per‑flight geotagging in Mission Planner is slow and error‑prone.",
      approach:
        "Scan mission folders (F1, F2, …). Pair photos with BIN logs, detect CAM vs photo mismatch, trim early test shots, export clean CSV for Metashape.",
      impact: "Cuts prep from ~1–2h to ~5–10m. Fewer bad tags and rework.",
      link: "#",
    },
    {
      title: "Batch Import Raw (Metashape Plugin)",
      stack: ["Python", "Agisoft Metashape"],
      status: "Shipped",
      problem: "Importing flights and references chunk‑by‑chunk wastes time.",
      approach:
        "Create chunks per flight, attach reference CSV, map XYZ/Yaw/Pitch/Roll, auto‑name chunks, save project.",
      impact: "Removes repetitive import work and naming mistakes.",
      link: "#",
    },
    {
      title: "Automate CMF (ArcMap Plugin)",
      stack: ["Python", "ArcMap"],
      status: "Shipped",
      problem: "CarryMap creation needs many SHP overlays, styles, and queries.",
      approach:
        "Parse ECW filename → load required SHPs → apply symbology/labels/queries → set MXD name → export.",
      impact: "Standardized deliverables and faster CMF turnaround.",
      link: "#",
    },
    {
      title: "Spot Spray Plan",
      stack: ["GIS", "Mission Planner"],
      status: "Shipped",
      problem: "Authoring .waypoints for spray missions is tedious.",
      approach:
        "Convert point SHP/DBF (coords+alt) into MP .waypoints with open‑pump → loiter → close‑pump sequence.",
      impact: "Precision spot spraying with minimal MP work.",
      link: "#",
    },
    {
      title: "Bulk QR Code Web App",
      stack: ["TypeScript", "Web"],
      status: "Shipped",
      problem: "Manual QR generation slows map verification.",
      approach: "Bulk‑generate codes linked to server data with CSV import/export.",
      impact: "Rapid code creation for verified map workflows.",
      link: "#",
    },
    {
      title: "UAV Monitoring System",
      stack: ["AI", "Web"],
      status: "In Progress",
      problem: "No unified tracking for flights, processing, and outputs.",
      approach:
        "Asset registry, flight‑log ingestion, processing pipelines, QA flags, alerts, dashboards. AI to summarize runs and suggest fixes.",
      impact: "End‑to‑end traceability and quicker incident recovery.",
      link: "#",
    },
  ],
  hardware: [
    {
      name: "Fixed‑Wing Mapping UAV",
      specs: [
        "~50 min flight (30% reserve)",
        "~250 ha coverage per flight",
        "35 km max distance",
        "12 km telemetry (flat)",
      ],
    },
    {
      name: "Spraying Drone",
      specs: [
        "~20 min flight",
        "10 L capacity",
        "Spot spraying for precision and reduced loss",
      ],
    },
  ],
  analytics: ["Thematic", "Land use", "Contour", "Slope", "Flood"],
  education: [
    {
      school: "Universitas Terbuka",
      degree: "Bachelor of Arts • English Language and Literature",
      start: "2016",
      end: "2020",
    },
    {
      school: "SMKN 1 Pangkalan Bun",
      degree: "High School Diploma • ICT",
      start: "2012",
      end: "2015",
    },
  ],
};
// ======== END EDIT ZONE ========

// ---- Animation variants ----
const slideUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const fadeIn = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } };

export default function App() {
  // Light mode only + smooth scroll
  useEffect(() => {
    if (typeof document !== "undefined") document.documentElement.style.scrollBehavior = "smooth";
  }, []);
  return (
    <main className="bg-white text-neutral-900 min-h-screen">
      <Noise />
      <Header />
      <Hero />
      <RoleFocus />
      <Builds />
      <Monitoring />
      <Hardware />
      <Analytics />
      <Education />
      <Footer />
      <CursorSpotlight />
    </main>
  );
}

// ---------------- Header ----------------
function Header() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-neutral-200">
      <motion.div style={{ width }} className="h-0.5 bg-neutral-900" />
      <div className="relative mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#top" className="font-semibold tracking-tight text-lg">
          {profile.name}
        </a>
        <button
          className="md:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-neutral-400"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <nav
          className={`${menuOpen ? 'flex flex-col absolute top-full left-0 w-full bg-white border-b border-neutral-200 px-4 py-2' : 'hidden'} md:static md:flex md:flex-row md:items-center md:gap-1 text-sm`}
        >
          <NavLink href="#role" onClick={() => setMenuOpen(false)}>Role</NavLink>
          <NavLink href="#builds" onClick={() => setMenuOpen(false)}>Builds</NavLink>
          <NavLink href="#monitoring" onClick={() => setMenuOpen(false)}>Monitoring</NavLink>
          <NavLink href="#hardware" onClick={() => setMenuOpen(false)}>Hardware</NavLink>
          <NavLink href="#education" onClick={() => setMenuOpen(false)}>Education</NavLink>
          <NavLink href="#contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
          <CTAButtons />
        </nav>
      </div>
    </div>
  );
}

function CTAButtons() {
  const cvHref = profile.links.cv && profile.links.cv !== "#" ? profile.links.cv : "#contact";
  return (
    <div className="ml-2 flex items-center gap-2">
      <PrimaryButton href={cvHref}>
        <Download size={14} /> CV
      </PrimaryButton>
      <SecondaryButton href={profile.links.github}>
        <Github size={14} /> GitHub
      </SecondaryButton>
    </div>
  );
}

function NavLink({ href, children, onClick }) {
  return (
    <motion.a
      href={href}
      onClick={(e) => {
        smoothScroll(e, href);
        if (onClick) onClick(e);
      }}
      className="relative px-3 py-2 rounded-xl hover:bg-neutral-100 focus:outline-none"
      variants={fadeIn}
      initial="hidden"
      animate="show"
    >
      {children}
    </motion.a>
  );
}

function smoothScroll(e, href) {
  if (!href?.startsWith("#")) return;
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------------- Hero ----------------
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-20 pb-12">
      <GridBG />
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[auto,1fr] gap-8 items-center">
          <motion.img
            src={profile.avatarUrl}
            alt={`${profile.name} avatar`}
            className="w-32 h-32 md:w-40 md:h-40 rounded-3xl ring-1 ring-neutral-200 object-cover shadow-sm"
            loading="eager"
            style={{ y: y1, scale }}
          />
          <div>
            <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight" style={{ y: y2 }}>
              {profile.name}
            </motion.h1>
            <p className="mt-2 text-base sm:text-lg text-neutral-700">{profile.headline}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-600">
              <MapPin size={16} /> {profile.location}
            </p>
            <p className="mt-4 max-w-3xl text-neutral-700 leading-relaxed">
              {profile.summary}
            </p>
            <HeroLinks />
            <MasonrySkills />
            <Marquee>{profile.skills}</Marquee>
            <div className="mt-6 flex flex-wrap gap-2">
              <PrimaryButton href="#builds">
                <Sparkles size={16} /> See my builds
              </PrimaryButton>
              <SecondaryButton href={`mailto:${profile.links.email}`}>
                <Mail size={16} /> Contact
              </SecondaryButton>
              <SecondaryButton href={profile.links.linkedin}>
                <Linkedin size={16} /> LinkedIn
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrimaryButton({ href, children }) {
  const link = href === "#" ? "#contact" : href;
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e, link)}
      className="inline-flex items-center gap-2 rounded-2xl border border-neutral-900 bg-neutral-900 text-white px-4 py-2 hover:opacity-90"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

function SecondaryButton({ href, children }) {
  const link = href === "#" ? "#contact" : href;
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e, link)}
      className="inline-flex items-center gap-2 rounded-2xl border border-neutral-200 px-4 py-2 hover:bg-neutral-100"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

function HeroLinks() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-neutral-700">
      <IconLink href={`mailto:${profile.links.email}`} label={profile.links.email}>
        <Mail size={16} />
      </IconLink>
      {profile.links.phone && <Divider />}
      {profile.links.phone && (
        <IconLink href={`tel:${profile.links.phone}`} label={profile.links.phone}>
          <Phone size={16} />
        </IconLink>
      )}
      {profile.links.linkedin && <Divider />}
      {profile.links.linkedin && (
        <IconLink href={profile.links.linkedin} label="LinkedIn">
          <Linkedin size={16} />
        </IconLink>
      )}
      {profile.links.website && <Divider />}
      {profile.links.website && (
        <IconLink href={profile.links.website} label="Website">
          <Globe size={16} />
        </IconLink>
      )}
      {profile.links.github && <Divider />}
      {profile.links.github && (
        <IconLink href={profile.links.github} label="GitHub">
          <Github size={16} />
        </IconLink>
      )}
    </div>
  );
}

// ---------------- Role Focus ----------------
function RoleFocus() {
  const exp = profile.experiences[0];
  return (
    <section id="role" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Latest Role" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          I prioritize reliable mapping throughput: frictionless intake → processing → QA → delivery with clear ownership and metrics.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={slideUp} className="md:col-span-2 rounded-3xl border border-neutral-200 p-6">
            <h3 className="font-medium text-lg">
              {exp.role} · {exp.company}
            </h3>
            <p className="text-sm text-neutral-600">
              {exp.location} • {exp.start} — {exp.end}
            </p>
            <ul className="mt-4 space-y-2">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex gap-2 text-sm text-neutral-800">
                  <Check size={16} className="mt-0.5" /> {b}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={slideUp} className="rounded-3xl border border-neutral-200 p-6">
            <div className="text-sm font-medium">Toolchain</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {exp.stack?.map((s, i) => (
                <span key={i} className="px-2 py-1 rounded-full text-xs border border-neutral-200">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-4 text-sm font-medium">Impact</div>
            <ul className="mt-2 space-y-1 text-sm text-neutral-700">
              {exp.impact?.map((s, i) => (
                <li key={i} className="flex gap-2">
                  <Check size={14} className="mt-0.5" /> {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

// ---------------- Builds & Automation ----------------
function Builds() {
  if (!Array.isArray(profile.automationTools) || !profile.automationTools.length) return null;
  return (
    <section id="builds" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Builds & Automation" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          Tools that remove manual steps and enforce consistency across mapping pipelines.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.automationTools.map((tool, i) => (
            <AutomationCard key={i} tool={tool} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function AutomationCard({ tool }) {
  const demoHref = tool.link && tool.link !== "#" ? tool.link : "#contact";
  return (
    <motion.div
      variants={slideUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="rounded-3xl border border-neutral-200 p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="font-medium text-lg tracking-tight">{tool.title}</div>
        <span className="text-[10px] px-2 py-1 rounded-full border border-neutral-200">{tool.status}</span>
      </div>
      <p className="mt-2 text-sm text-neutral-700">{tool.problem}</p>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div>
          <div className="text-xs uppercase tracking-wide text-neutral-500">Approach</div>
          <p className="mt-1 text-neutral-800">{tool.approach}</p>
        </div>
        <div className="sm:col-span-2">
          <div className="text-xs uppercase tracking-wide text-neutral-500">Impact</div>
          <p className="mt-1 text-neutral-800">{tool.impact}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {tool.stack?.map((t, idx) => (
          <span key={idx} className="px-2 py-1 rounded-full text-[10px] border border-neutral-200">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <SecondaryButton href={demoHref}>
          <ExternalLink size={16} /> Demo
        </SecondaryButton>
        <SecondaryButton href={`mailto:${profile.links.email}?subject=${encodeURIComponent(tool.title)} demo`}>
          <Mail size={16} /> Ask
        </SecondaryButton>
      </div>
    </motion.div>
  );
}

// ---------------- Monitoring ----------------
function Monitoring() {
  const monitoring = profile.automationTools.find((t) => t.title === "UAV Monitoring System");
  if (!monitoring) return null;
  return (
    <section id="monitoring" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="AI & Monitoring" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          Designing an operations layer that tracks flights, assets, processing, QA, and outputs with clear alerts and summaries.
        </p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div variants={slideUp} className="md:col-span-2 rounded-3xl border border-neutral-200 p-6">
            <h3 className="font-medium text-lg">
              {monitoring.title}
              <span className="text-[10px] align-middle px-2 py-1 ml-2 rounded-full border border-neutral-200">
                {monitoring.status}
              </span>
            </h3>
            <p className="mt-2 text-sm text-neutral-700">{monitoring.approach}</p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Feature title="Asset registry" />
              <Feature title="Flight log ingestion" />
              <Feature title="Processing pipelines (geotag, import, orthomosaic)" />
              <Feature title="QA flags and alerts" />
              <Feature title="Map outputs + deliverables" />
              <Feature title="Dashboards and status views" />
              <Feature title="AI summaries and fix suggestions" />
            </div>
          </motion.div>
          <motion.div variants={slideUp} className="rounded-3xl border border-neutral-200 p-6">
            <div className="text-sm font-medium">Why AI</div>
            <ul className="mt-2 space-y-1 text-sm text-neutral-700">
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5" /> Faster coding with codegen and refactors.
              </li>
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5" /> Detect anomalies in logs and imagery.
              </li>
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5" /> Auto‑summarize runs for managers.
              </li>
              <li className="flex gap-2">
                <Check size={14} className="mt-0.5" /> Recommend next actions when steps fail.
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function Feature({ title }) {
  return <div className="rounded-xl border border-neutral-200 p-3 text-sm">{title}</div>;
}

// ---------------- Hardware ----------------
function Hardware() {
  if (!Array.isArray(profile.hardware) || !profile.hardware.length) return null;
  return (
    <section id="hardware" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Hardware" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          Endurance and precision platforms tailored for mapping and spray missions.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.hardware.map((h, i) => (
            <motion.div
              key={i}
              variants={slideUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="rounded-3xl border border-neutral-200 p-6"
            >
              <div className="font-medium">{h.name}</div>
              <ul className="mt-3 space-y-1 text-sm text-neutral-700">
                {h.specs?.map((s, idx) => (
                  <li key={idx} className="flex gap-2">
                    <Check size={14} className="mt-0.5" /> {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ---------------- Analytics ----------------
function Analytics() {
  if (!Array.isArray(profile.analytics) || !profile.analytics.length) return null;
  return (
    <section id="analytics" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Analytics Outputs" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          Analytic products produced from aerial data.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {profile.analytics.map((a, i) => (
            <motion.span
              key={i}
              variants={fadeIn}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="px-2 py-1 rounded-full text-xs border border-neutral-200"
            >
              {a}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ---------------- Education ----------------
function Education() {
  if (!Array.isArray(profile.education) || !profile.education.length) return null;
  return (
    <section id="education" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Education" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.education.map((ed, i) => (
            <motion.div
              key={i}
              variants={slideUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="rounded-3xl border border-neutral-200 p-6"
            >
              <div className="font-medium">{ed.school}</div>
              <div className="text-sm text-neutral-600">{ed.degree}</div>
              <div className="mt-1 text-sm text-neutral-600">
                {ed.start} — {ed.end}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

// ---------------- Footer ----------------
function Footer() {
  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pt-10 pb-20">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="rounded-3xl border border-neutral-200 p-6"
      >
        <SectionHeader title="Contact" subtle />
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="space-y-2 text-sm">
            <p>
              Email: <a className="underline underline-offset-4" href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            </p>
            {profile.links.phone && (
              <p>
                Phone: <a className="underline underline-offset-4" href={`tel:${profile.links.phone}`}>{profile.links.phone}</a>
              </p>
            )}
            {profile.links.linkedin && (
              <p>
                LinkedIn: <a className="underline underline-offset-4" href={profile.links.linkedin}>linkedin.com/in/…</a>
              </p>
            )}
            {profile.links.website && (
              <p>
                Website: <a className="underline underline-offset-4" href={profile.links.website}>{profile.links.website}</a>
              </p>
            )}
            {profile.links.github && (
              <p>
                GitHub: <a className="underline underline-offset-4" href={profile.links.github}>{profile.links.github}</a>
              </p>
            )}
          </div>
          <form className="space-y-3" action={`mailto:${profile.links.email}`} method="post" encType="text/plain">
            <FancyInput placeholder="Your name" name="name" />
            <FancyInput placeholder="Your email" name="email" />
            <FancyTextarea placeholder="Message" name="message" />
            <Magnetic>
              <button className="rounded-2xl px-5 py-2 border border-neutral-200 bg-white hover:bg-neutral-100 inline-flex items-center gap-2">
                <Sparkles size={16} /> Send
              </button>
            </Magnetic>
          </form>
        </div>
      </motion.div>
      <p className="mt-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} {profile.name}. Built with React + Tailwind + Framer Motion.
      </p>
    </footer>
  );
}

// ---------------- UI bits ----------------
function Divider() {
  return <span className="mx-1.5 h-3 w-px bg-neutral-300 inline-block" aria-hidden />;
}

function IconLink({ href, label, children }) {
  const link = href === "#" ? "#contact" : href;
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e, link)}
      className="inline-flex items-center gap-1 hover:underline underline-offset-4"
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    >
      {children}
      <span>{label}</span>
    </motion.a>
  );
}

function FancyInput(props) {
  return (
    <motion.input
      {...props}
      className="w-full rounded-2xl border border-neutral-200 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-neutral-300"
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    />
  );
}

function FancyTextarea(props) {
  return (
    <motion.textarea
      {...props}
      className="w-full h-28 rounded-2xl border border-neutral-200 bg-transparent p-3 focus:outline-none focus:ring-2 focus:ring-neutral-300"
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
    />
  );
}

function SectionHeader({ title, subtle }) {
  return (
    <div className="relative">
      <h2 className={`text-xl font-semibold tracking-tight`}>{title}</h2>
      {!subtle && <span className="block h-px w-24 bg-neutral-900 mt-1" />}
    </div>
  );
}

function GridBG() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Grid />
    </div>
  );
}

function Grid() {
  const rows = new Array(20).fill(0);
  const cols = new Array(16).fill(0);
  return (
    <div className="absolute inset-0 opacity-[0.06]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute inset-0 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />
      <div className="sr-only">{rows.length * cols.length} decorative grid dots</div>
    </div>
  );
}

function Noise() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[-1] mix-blend-soft-light opacity-[0.04]"
      style={{ backgroundImage: `url('data:image/svg+xml;utf8,${encodeURIComponent(generateNoiseSVG())}')` }}
    />
  );
}

function generateNoiseSVG() {
  const seed = 9;
  const rects = new Array(80)
    .fill(0)
    .map(
      (_, i) =>
        `<rect x="${(i * 37) % 300}" y="${(i * 91) % 150}" width="2" height="2" fill="black" opacity="${
          0.03 + ((i * seed) % 7) / 100
        }"/>`
    )
    .join("");
  return `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='150'>${rects}</svg>`;
}

function MasonrySkills() {
  if (!profile.skills?.length) return null;
  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2">
        {profile.skills.map((s, i) => (
          <motion.span
            key={i}
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="px-2 py-1 rounded-full text-xs border border-neutral-200 bg-white"
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function Marquee({ children }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div className="relative mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <motion.div className="flex gap-8 whitespace-nowrap py-3 px-4" animate={{ x: [0, -400] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}>
        {items.concat(items).map((it, i) => (
          <span key={i} className="text-xs opacity-80">
            {String(it)}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Tilt({ children }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-50, 50], [8, -8]);
  const rotateY = useTransform(x, [-50, 50], [-8, 8]);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 });
  function onMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = e.clientX - rect.left - rect.width / 2;
    const py = e.clientY - rect.top - rect.height / 2;
    x.set(px);
    y.set(py);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
      className="[perspective:1000px]"
    >
      {children}
    </motion.div>
  );
}

function CursorSpotlight() {
  const r = 160;
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[-1] transition"
      style={{
        background: `radial-gradient(${r}px ${r}px at ${pos.x}px ${pos.y}px, rgba(0,0,0,0.06), transparent 70%)`,
      }}
    />
  );
}

// ------------- Magnetic component -------------
function Magnetic({ children, strength = 14, radius = 80 }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 });

  function onMove(e) {
    if (prefersReduced) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const within = dist < radius;
    if (!within) {
      x.set(0);
      y.set(0);
      return;
    }
    const ratio = 1 - dist / radius;
    x.set(((dx / dist) || 0) * strength * ratio);
    y.set(((dy / dist) || 0) * strength * ratio);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      <motion.div style={{ x: sx, y: sy }}>{children}</motion.div>
    </div>
  );
}

// ------------- Smoke tests (console) -------------
function __assert(cond, msg) {
  if (cond) console.log("✓", msg);
  else console.error("✗", msg);
}

function __runSmokeTests() {
  try {
    __assert(!!motion && typeof motion.div === "function", "framer-motion available or safely shimmed");
    __assert(typeof Magnetic === "function", "Magnetic component defined");
    __assert(typeof Mail === "function" && typeof ExternalLink === "function", "lucide-react icons available");
    __assert(typeof profile.name === "string" && profile.name.length > 0, "profile.name present");

    __assert(Array.isArray(profile.automationTools) && profile.automationTools.length >= 3, "automation tools present");
    const okAuto = profile.automationTools.every(
      (a) => a && typeof a.title === "string" && typeof a.problem === "string" && typeof a.approach === "string" && typeof a.impact === "string"
    );
    __assert(okAuto, "automation tool fields valid with problem/approach/impact");

    __assert(Array.isArray(profile.hardware) && profile.hardware.length >= 1, "hardware list present");
    __assert(Array.isArray(profile.analytics) && profile.analytics.length >= 3, "analytics tags present");

    // Buttons wired
    const fallbackOk = (href) => href === "#" || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:");
    __assert(fallbackOk(profile.links.cv ?? "#"), "CV link has valid scheme or fallback");
  } catch (e) {
    console.error("Smoke tests error", e);
  }
}

if (typeof window !== "undefined") {
  setTimeout(__runSmokeTests, 0);
}
