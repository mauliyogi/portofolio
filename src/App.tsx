import React, { useEffect, useRef, useState } from "react";
import * as FM from "framer-motion";
import {
  Mail,
  Linkedin,
  MapPin,
  Phone,
  Github,
  ExternalLink,
  Check,
  Sparkles,
  Download,
  Clock,
} from "lucide-react";

// ---- Framer Motion robust shim ----
function createMotionShim() {
  const factory = (tag: any) =>
    React.forwardRef(({ children, ...props }: any, ref: any) => {
      const Tag: any = tag;
      return (
        <Tag ref={ref} {...props}>
          {children}
        </Tag>
      );
    });

  // Base proxy that returns intrinsic elements for any tag
  const baseProxy: any = new Proxy(
    {},
    {
      get: (_t, prop) => (typeof prop === "string" ? factory(prop) : undefined),
    }
  );

  // If FM.motion exists, wrap it so missing tags fall back to our factory
  const fmMotion: any = (FM as any)?.motion;
  if (fmMotion) {
    return new Proxy(fmMotion, {
      get(target: any, prop: any, receiver) {
        const existing = Reflect.get(target, prop, receiver);
        if (typeof existing === "function") return existing;
        return typeof prop === "string" ? factory(prop) : existing;
      },
    });
  }

  return baseProxy;
}

const motion: any = createMotionShim();
const useMotionValue = (FM as any)?.useMotionValue || (() => ({ set: () => {}, get: () => 0 } as any));
const useSpring = (FM as any)?.useSpring || ((v: any) => v);
const useScroll = (FM as any)?.useScroll || ((..._args: any[]) => ({ scrollYProgress: { on: () => {}, get: () => 0 } } as any));
const useTransform = (FM as any)?.useTransform || ((_: any, __: any, out: any) => (Array.isArray(out) ? out[0] : out));
const useReducedMotion = (FM as any)?.useReducedMotion || (() => false);

// ======== EDIT THIS DATA ONLY ========
const profile = {
  name: "Mauli Yogi",
  headline: "UAV & GIS Specialist",
  summary:
    "UAV operations and GIS analysis specialist. I also leverage AI to build and code automation that simplifies workflows and improves traceability across mapping pipelines.",
  location: "Central Kalimantan, Indonesia",
  avatarUrl:
    "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=400&h=400&fm=webp",
  links: {
    email: "mauliyogi@gmail.com",
    phone: "+62 821-5483-4015",
    linkedin: "https://www.linkedin.com/in/mauliyogi",
    github: "https://github.com/mauliyogi",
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
    "Global Mapper",
    "Python",
    "TypeScript",
    "Automation",
    "LLM",
    "Remote Sensing",
  ],
  experiences: [
    {
      role: "UAV Pilot (GIS)",
      company: "PT. Sawit Sumbermas Sarana Tbk",
      start: "2021",
      end: "Present",
      location: "Pangkalan Bun, Indonesia",
      description:
        "I own end-to-end mapping operations: mission planning, data capture, processing, QA, and delivery. I also code the automation used by the team and maintain the fixed‑wing and spray platforms used in production.",
      bullets: [
        "Capture aerial imagery and video for plantation monitoring.",
        "Convert imagery to orthomosaics and decision‑ready maps.",
        "Analyze outputs to support management decisions.",
        "Assemble and maintain UAV platforms.",
        "Own spatial data QA and delivery to stakeholders.",
      ],
      stack: [
        "UAV",
        "Metashape",
        "ArcMap",
        "Global Mapper",
        "Mission Planner",
        "Python",
        "TypeScript",
        "LLM",
      ],
      impact: [
        "Reduced geotag/import prep from hours to minutes via automation.",
        "Improved geotag accuracy by auto‑trimming off‑mission test frames.",
        "Standardized CarryMap packaging with consistent symbology and labels.",
        "Faster spray planning through auto‑.waypoints generation.",
      ],
    },
    // Past roles
    {
      role: "Accounting Staff",
      company: "PT. Media Palangka Pambelum",
      start: "2017",
      end: "2019",
      location: "Pangkalan Bun, Indonesia",
      bullets: [
        "Maintained accounts and fixed assets.",
        "Reconciled discrepancies and produced financial reports.",
        "Handled end‑to‑end accounting cycle and statements.",
      ],
    },
    {
      role: "Administration Staff",
      company: "PT. Media Kalimantan Mandiri",
      start: "2017",
      end: "2017",
      location: "Pangkalan Bun, Indonesia",
      bullets: [
        "Optimized initiatives with marketing team.",
        "Managed records and databases.",
        "Issued invoices, processed payments, updated accounts.",
        "Supported events and workshops.",
      ],
    },
    {
      role: "Logistic Staff",
      company: "PT. Media Kalimantan Mandiri",
      start: "2015",
      end: "2016",
      location: "Pangkalan Bun, Indonesia",
      bullets: [
        "Tracked inventory and ran cycle counts.",
        "Replenished stock to avoid production interruptions.",
        "Maintained safe, organized storage by category.",
      ],
    },
  ],
  automationTools: [
    // Hardware platforms — built by me and used in production (top)
    {
      title: "Mapping UAV (Fixed Wing)",
      stack: ["UAV", "Assembly", "Tuning"],
      status: "Shipped",
      problem: "Need high‑coverage mapping with long endurance in large plantations.",
      approach:
        "I assembled and tuned a fixed‑wing platform optimized for endurance and coverage with stable telemetry links and mapping payload.",
      impact:
        "~50 min flight (30% reserve), ~250 ha per flight, 35 km distance, up to 12 km telemetry in flat terrain.",
      description:
        "Platform used for routine aerial mapping to feed the orthomosaic pipeline.",
      images: [
        "https://placehold.co/400x300.webp?text=UAV+1",
        "https://placehold.co/400x300.webp?text=UAV+2",
        "https://placehold.co/400x300.webp?text=UAV+3",
      ],
      metrics: [
        "Coverage per flight ≈250 ha",
        "Time saved vs manual mapping 60%",
        "Accuracy ±5 cm",
      ],
    },
    {
      title: "Spraying UAV (Quadcopter)",
      stack: ["UAV", "Assembly", "Spray System"],
      status: "Shipped",
      problem: "Manual spot spraying is slow and inconsistent.",
      approach:
        "I built and configured a spray drone with servo‑controlled pump integration compatible with Mission Planner commands.",
      impact:
        "~20 min flight, 10 L capacity, accurate spot application reduces chemical use and drift.",
      description: "Deployed for spot‑spray missions generated by the Spot Spray Planner tool.",
      images: [
        "https://placehold.co/400x300.webp?text=Spray+1",
        "https://placehold.co/400x300.webp?text=Spray+2",
        "https://placehold.co/400x300.webp?text=Spray+3",
      ],
      metrics: [
        "10 L payload",
        "≈20 min flight",
        "Cuts chemical use 15%",
      ],
    },
    // Software builds — made by me
    {
      title: "Batch Geotagger",
      stack: ["Python", "Standalone EXE"],
      status: "Shipped",
      problem: "Manual per‑flight geotagging in Mission Planner is slow and error‑prone.",
      approach:
        "I built a tool that scans mission folders (F1, F2, …), pairs photos with BIN logs, detects CAM vs photo mismatch, trims early test shots, and exports clean CSV for Metashape.",
      impact: "Cuts prep from ~1–2h to ~5–10m. Fewer bad tags and rework.",
      link: "#",
      images: [
        "https://placehold.co/400x300.webp?text=Ortho+1",
        "https://placehold.co/400x300.webp?text=Ortho+2",
        "https://placehold.co/400x300.webp?text=Ortho+3",
      ],
      metrics: [
        "Prep time 5–10 min vs 1–2 h",
        "Auto-trim improves accuracy",
        "Handles dozens of flights",
      ],
    },
    {
      title: "Batch Import Raw (Metashape Plugin)",
      stack: ["Python", "Agisoft Metashape"],
      status: "Shipped",
      problem: "Importing flights and references chunk‑by‑chunk wastes time.",
      approach:
        "I wrote a plugin that creates chunks per flight, attaches reference CSV, maps XYZ/Yaw/Pitch/Roll, auto‑names chunks, and saves the project.",
      impact: "Removes repetitive import work and naming mistakes.",
      link: "#",
    },
    {
      title: "Automate CMF (ArcMap Plugin)",
      stack: ["Python", "ArcMap"],
      status: "Shipped",
      problem: "CarryMap creation needs many SHP overlays, styles, and queries.",
      approach:
        "I automated ECW‑driven templates: parse ECW filename → load required SHPs → apply symbology/labels/queries → set MXD name → export.",
      impact: "Standardized deliverables and faster CMF turnaround.",
      link: "#",
    },
    {
      title: "Spot Spray Planner (ArcMap Plugin)",
      stack: ["Python", "ArcMap"],
      status: "Shipped",
      problem: "Authoring .waypoints for spray missions is tedious.",
      approach:
        "I built a converter from point SHP/DBF (coords+alt) to Mission Planner .waypoints with open‑pump → loiter → close‑pump sequence.",
      impact: "Precision spot spraying with minimal Mission Planner work.",
      link: "#",
      images: [
        "https://placehold.co/400x300.webp?text=Mission+1",
        "https://placehold.co/400x300.webp?text=Mission+2",
        "https://placehold.co/400x300.webp?text=Mission+3",
      ],
      metrics: [
        "Faster mission setup",
        "Improved spray accuracy",
        "Coverage per flight ~20 ha",
      ],
    },
    {
      title: "Bulk Qr Code (Web App)",
      stack: ["TypeScript", "Web"],
      status: "Shipped",
      problem: "Manual QR generation slows map verification.",
      approach:
        "I created a web app to bulk‑generate codes linked to server data with CSV import/export.",
      impact: "Rapid code creation for verified map workflows.",
      link: "#",
    },
    {
      title: "UAV Monitoring System",
      stack: ["AI", "Web"],
      status: "In Progress",
      problem: "No unified tracking for flights, processing, and outputs.",
      approach:
        "Designing asset registry, flight‑log ingestion, processing pipelines, QA flags, alerts, dashboards, and AI summaries/fix suggestions.",
      impact: "End‑to‑end traceability and quicker incident recovery.",
      link: "#",
    },
  ],
  // Detailed analytics outputs (cards)
  analytics: [
    {
      name: "Land‑Use Map",
      description: "Classified land uses from imagery for planning and compliance.",
      use: "Estate planning, zoning, compliance checks.",
      impact: "Faster approvals and clearer allocation of field work.",
    },
    {
      name: "Contour & DTM",
      description: "Elevation contours and terrain models from photogrammetry.",
      use: "Engineering estimates, road planning, drainage design.",
      impact: "Better earthwork planning and reduced rework.",
    },
    {
      name: "Slope Analysis",
      description: "Percent slope raster derived from DTM.",
      use: "Erosion risk, accessibility, machine routing.",
      impact: "Safer routing and optimized block operations.",
    },
    {
      name: "Flood Susceptibility",
      description: "Low‑lying areas flagged via terrain + historical water presence.",
      use: "Drainage improvement prioritization and risk alerts.",
      impact: "Reduced downtime after heavy rain.",
    },
  ],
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
  certifications: [
    { name: "EF SET English Certificate (C2 Proficient)", issued: "Jul 2020" },
    { name: "APDI Remote Pilot Certification", issued: "Jul 2025" },
  ],
};
// ======== END EDIT ZONE ========

// ---- Animation variants ----
const slideUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } },
};
const slideUpFast = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.18, ease: "easeOut" } },
};
const fadeIn = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.25 } } };
const staggerChildren = { show: { transition: { staggerChildren: 0.04 } } };

export default function Portfolio() {
  // Light mode default + smooth scroll
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.scrollBehavior = "smooth";
    }
  }, []);
  return (
    <main className="bg-white text-neutral-900 min-h-screen">
      <Noise />
      <Header />
      <Hero />
      <RoleFocus />
      <Builds />
      <Analytics />
      <PastExperience />
      <Education />
      <Certifications />
      <Footer />
      <CursorSpotlight />
      <SideNav />
      <MobileCTA />
    </main>
  );
}

// ---------------- Header ----------------
function Header() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-neutral-200">
      <motion.div style={{ width }} className="h-0.5 bg-neutral-900" />
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-center">
        <div id="header-title" className="font-semibold tracking-widest text-xs md:text-sm">PORTOFOLIO</div>
      </div>
    </div>
  );
}

// ---------------- Floating Side Nav ----------------
function SideNav() {
  const sections = [
    { id: "role", label: "Role" },
    { id: "builds", label: "Builds" },
    { id: "analytics", label: "Analytics" },
    { id: "experience", label: "Experience" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    const handler = () => {
      let best = sections[0].id;
      let bestDist = Infinity;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - 120);
        if (dist < bestDist) {
          best = s.id;
          bestDist = dist;
        }
      }
      setActive(best);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, []);
  return (
    <nav aria-label="Section navigation" className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 flex-col gap-2 z-40">
      {sections.map((s) => (
        <motion.a
          key={s.id}
          href={`#${s.id}`}
          onClick={(e) => smoothScroll(e as any, `#${s.id}`)}
          className={`group flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs bg-white/90 backdrop-blur ${
            active === s.id ? "border-neutral-900" : "border-neutral-200"
          }`}
          whileHover={{ y: -1 }}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${active === s.id ? "bg-neutral-900" : "bg-neutral-300"}`} />
          <span className="text-neutral-800">{s.label}</span>
        </motion.a>
      ))}
    </nav>
  );
}

function MobileCTA() {
  const link = profile.links.cv || "#contact";
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e as any, link)}
      className="md:hidden fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-4 py-2 shadow-lg"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Download size={16} /> Download CV
    </motion.a>
  );
}

// ---------------- Hero ----------------
function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref as any, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-20 pb-12">
      <GridBG />
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-[auto,1fr] gap-8 items-center">
          <motion.img
            src={profile.avatarUrl}
            alt={`${profile.name} avatar`}
            className="w-32 h-32 md:w-40 md:h-40 rounded-3xl ring-1 ring-neutral-200 object-cover shadow-sm"
            loading="eager"
            style={{ y: y1 as any, scale: scale as any }}
          />
          <div>
            <motion.h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-tight" style={{ y: y2 as any }}>
              {profile.name}
            </motion.h1>
            <p className="mt-2 text-lg text-neutral-700">{profile.headline}</p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-600">
              <MapPin size={16} /> {profile.location}
            </p>
            <p className="mt-4 max-w-3xl text-neutral-700 leading-relaxed">{profile.summary}</p>
            <HeroLinks />
            <MasonrySkills />
            <div className="mt-6 flex flex-wrap gap-2">
              <PrimaryButton href={profile.links.cv || "#contact"}>
                <Download size={16} /> Download CV
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  const link = href === "#" ? "#contact" : href;
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e as any, link)}
      className="inline-flex items-center gap-2 rounded-2xl border border-neutral-900 bg-neutral-900 text-white px-4 py-2 hover:opacity-90"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  const link = href === "#" ? "#contact" : href;
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e as any, link)}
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
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Latest Role" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          I prioritize reliable mapping throughput: frictionless intake → processing → QA → delivery with clear ownership and metrics.
        </p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 min-h-[320px]">
          <motion.div variants={slideUpFast} className="md:col-span-2 rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300" whileHover={{ y: -4 }}>
            <h3 className="font-medium text-lg">
              {exp.role} · {exp.company}
            </h3>
            <p className="text-sm text-neutral-600">
              {exp.location} • {exp.start} — {exp.end}
            </p>
            {exp.description && (
              <p className="mt-3 text-sm text-neutral-800 leading-relaxed">{exp.description}</p>
            )}
            <ul className="mt-4 space-y-2">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex gap-2 text-sm text-neutral-800">
                  <Check size={16} className="mt-0.5" /> {b}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div variants={slideUpFast} className="rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300" whileHover={{ y: -4 }}>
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

// ---------------- Builds & Projects (includes hardware) ----------------
function Builds() {
  const [statusFilter, setStatusFilter] = useState("All");
  if (!Array.isArray(profile.automationTools) || !profile.automationTools.length) return null;
  const tools = profile.automationTools.filter((t: any) => {
    if (statusFilter === "All") return true;
    const s = String(t.status || "").toLowerCase();
    return statusFilter === "Shipped" ? s.includes("ship") : s.includes("progress");
  });
  return (
    <section id="builds" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Builds & Projects" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          Software and platforms I built to remove manual work, enforce consistency, and increase throughput.
        </p>
        <div className="mt-6 flex gap-2">
          {["All", "Shipped", "In Progress"].map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`text-sm px-3 py-1 rounded-full border ${
                statusFilter === f
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "border-neutral-200 text-neutral-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[320px]"
        >
          {tools.map((tool, i) => (
            <AutomationCard key={i} tool={tool} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function statusStyles(status?: string) {
  const s = String(status || "").toLowerCase();
  if (s.includes("progress")) return "border-amber-500 text-amber-800 bg-amber-100";
  if (s.includes("ship")) return "border-emerald-500 text-emerald-800 bg-emerald-100";
  return "border-neutral-400 text-neutral-700 bg-neutral-50";
}
function statusIcon(status?: string) {
  const s = String(status || "").toLowerCase();
  if (s.includes("progress")) return <Clock size={12} />;
  if (s.includes("ship")) return <Check size={12} />;
  return null;
}

function AutomationCard({ tool }: { tool: any }) {
  const demoHref = tool.link && tool.link !== "#" ? tool.link : "#contact";
  return (
    <motion.div
      variants={slideUpFast}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-medium text-lg tracking-tight">{tool.title}</div>
          {tool.description && (
            <p className="mt-1 text-sm text-neutral-700">{tool.description}</p>
          )}
        </div>
        <span className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded-full border ${statusStyles(tool.status)}`}>
          {statusIcon(tool.status)} {tool.status}
        </span>
      </div>
      {Array.isArray(tool.images) && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {tool.images.map((img: string, idx: number) => (
            <img
              key={idx}
              src={img}
              loading="lazy"
              alt=""
              className="h-20 w-full object-cover rounded-md"
            />
          ))}
        </div>
      )}
      <p className="mt-3 text-sm text-neutral-700"><span className="uppercase text-[10px] tracking-wide text-neutral-500">Problem</span><br />{tool.problem}</p>
      <p className="mt-3 text-sm text-neutral-800"><span className="uppercase text-[10px] tracking-wide text-neutral-500">Approach</span><br />{tool.approach}</p>
      <p className="mt-3 text-sm text-neutral-800"><span className="uppercase text-[10px] tracking-wide text-neutral-500">Impact</span><br />{tool.impact}</p>
      {Array.isArray(tool.metrics) && (
        <ul className="mt-3 space-y-1">
          {tool.metrics.map((m: string, i: number) => (
            <li key={i} className="flex gap-2 text-sm text-neutral-800">
              <Check size={16} className="mt-0.5" /> {m}
            </li>
          ))}
        </ul>
      )}
      {Array.isArray(tool.stack) && (
        <div className="mt-3 flex flex-wrap gap-2">
          {tool.stack.map((t: string, idx: number) => (
            <span key={idx} className="px-2 py-1 rounded-full text-[10px] border border-neutral-200">
              {t}
            </span>
          ))}
        </div>
      )}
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

// ---------------- Analytics (card details) ----------------
function Analytics() {
  if (!Array.isArray(profile.analytics) || !profile.analytics.length) return null;
  return (
    <section id="analytics" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Analytics Outputs" />
        <p className="mt-3 text-neutral-700 max-w-3xl">
          Decision products derived from aerial data. Each card shows the purpose and operational impact.
        </p>
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[320px]"
        >
          {profile.analytics.map((an, i) => (
            <motion.div
              key={i}
              variants={slideUpFast}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300"
            >
              <div className="font-medium text-lg tracking-tight">{an.name}</div>
              <p className="mt-2 text-sm text-neutral-700">{an.description}</p>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-xs uppercase tracking-wide text-neutral-500">Use</div>
                  <p className="mt-1 text-neutral-800">{an.use}</p>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wide text-neutral-500">Impact</div>
                  <p className="mt-1 text-neutral-800">{an.impact}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <div className="mt-6 flex justify-center">
          <SecondaryButton href="#contact">See more</SecondaryButton>
        </div>
      </motion.div>
    </section>
  );
}

// ---------------- Past Experience (below analytics) ----------------
function PastExperience() {
  const past = Array.isArray(profile.experiences) ? profile.experiences.slice(1) : [];
  if (!past.length) return null;
  return (
    <section id="experience" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Past Experience" />
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[320px]"
        >
          {past.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={slideUpFast}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <div className="font-medium">
                    {exp.role} <span className="text-neutral-500">· {exp.company}</span>
                  </div>
                  <div className="text-sm text-neutral-600">{exp.location}</div>
                </div>
                <div className="text-sm text-neutral-600">
                  {exp.start} — {exp.end}
                </div>
              </div>
              <ul className="mt-4 space-y-2">
                {(exp.bullets || []).map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm text-neutral-800">
                    <Check size={16} className="mt-0.5" /> {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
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
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Education" />
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[320px]"
        >
          {profile.education.map((ed, i) => (
            <motion.div
              key={i}
              variants={slideUpFast}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300"
            >
              <div className="font-medium">{ed.school}</div>
              <div className="text-sm text-neutral-600">{ed.degree}</div>
              <div className="mt-1 text-sm text-neutral-600">
                {ed.start} — {ed.end}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ---------------- Certifications ----------------
function Certifications() {
  if (!Array.isArray(profile.certifications) || !profile.certifications.length) return null;
  return (
    <section id="certifications" className="py-16">
      <motion.div
        variants={slideUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-4"
      >
        <SectionHeader title="Certifications" />
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[320px]"
        >
          {profile.certifications.map((c, i) => (
            <motion.div
              key={i}
              variants={slideUpFast}
              whileHover={{ y: -4 }}
              className="rounded-3xl border border-neutral-200 p-6 hover:border-neutral-300"
            >
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-neutral-600">Issued {c.issued}</div>
            </motion.div>
          ))}
        </motion.div>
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
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Mail size={14} />
              <a className="underline underline-offset-4" href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
            </p>
            {profile.links.phone && (
              <p className="flex items-center gap-2">
                <Phone size={14} />
                <a className="underline underline-offset-4" href={`tel:${profile.links.phone}`}>{profile.links.phone}</a>
              </p>
            )}
            {profile.links.linkedin && (
              <p className="flex items-center gap-2">
                <Linkedin size={14} />
                <a className="underline underline-offset-4" href={profile.links.linkedin}>linkedin.com/in/mauliyogi</a>
              </p>
            )}
            {profile.links.github && (
              <p className="flex items-center gap-2">
                <Github size={14} />
                <a className="underline underline-offset-4" href={profile.links.github}>{profile.links.github}</a>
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

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const link = href === "#" ? "#contact" : href;
  return (
    <motion.a
      href={link}
      onClick={(e) => smoothScroll(e as any, link)}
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

function FancyInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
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

function FancyTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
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

function SectionHeader({ title, subtle }: { title: string; subtle?: boolean }) {
  return (
    <motion.div variants={fadeIn} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
      <h2 className={`text-xl font-semibold tracking-tight`}>{title}</h2>
      {!subtle && <span className="block h-px w-24 bg-neutral-900 mt-1" />}
    </motion.div>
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
      <div className="sr-only">decorative grid</div>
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
      (_: any, i: number) =>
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

function CursorSpotlight() {
  const r = 160;
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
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
function Magnetic({ children, strength = 14, radius = 80 }: { children: React.ReactNode; strength?: number; radius?: number }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20, mass: 0.4 } as any);
  const sy = useSpring(y, { stiffness: 300, damping: 20, mass: 0.4 } as any);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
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
      (x as any).set(0);
      (y as any).set(0);
      return;
    }
    const ratio = 1 - dist / radius;
    (x as any).set(((dx / dist) || 0) * strength * ratio);
    (y as any).set(((dy / dist) || 0) * strength * ratio);
  }

  function onLeave() {
    (x as any).set(0);
    (y as any).set(0);
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      <motion.div style={{ x: sx as any, y: sy as any }}>{children}</motion.div>
    </div>
  );
}

// ------------- Utils -------------
function smoothScroll(e: React.MouseEvent<HTMLElement, MouseEvent>, href: string) {
  if (!href?.startsWith("#")) return; // allow normal links
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) (el as HTMLElement).scrollIntoView({ behavior: "smooth", block: "start" });
}

// ------------- Smoke tests (console) -------------
function __assert(cond: any, msg: string) {
  if (cond) console.log("✓", msg);
  else console.error("✗", msg);
}

function __runSmokeTests() {
  try {
    __assert(!!motion && typeof (motion as any).div === "function", "framer-motion available or safely shimmed");
    __assert(typeof (motion as any).img === "function", "motion.img available");
    __assert(typeof Magnetic === "function", "Magnetic component defined");
    __assert(typeof Mail === "function" && typeof ExternalLink === "function", "lucide-react icons available");
    __assert(typeof profile.name === "string" && profile.name.length > 0, "profile.name present");

    __assert(Array.isArray(profile.automationTools) && profile.automationTools.length >= 5, "automation tools present incl. hardware");
    const okAuto = (profile.automationTools as any[]).every(
      (a) => a && typeof a.title === "string" && typeof a.problem === "string" && typeof a.approach === "string" && typeof a.impact === "string"
    );
    __assert(okAuto, "automation tool fields valid with problem/approach/impact");

    __assert(Array.isArray(profile.analytics) && profile.analytics.length >= 3, "analytics cards present");

    if (typeof document !== 'undefined') {
      __assert(!!document.querySelector('nav[aria-label="Section navigation"]'), "floating side navbar present");
      __assert(!!document.getElementById('header-title') && document.getElementById('header-title')!.textContent!.toUpperCase().includes('PORTOFOLIO'), 'header title is PORTOFOLIO');
      __assert(getComputedStyle(document.documentElement).scrollBehavior === 'smooth', 'smooth scroll enabled');
      ['role','builds','analytics','experience','education','contact'].forEach(id => {
        __assert(!!document.getElementById(id), `section #${id} exists`);
      });
    }

    __assert((slideUpFast as any).show.transition.duration <= 0.25, "fast card animation ≤ 0.25s");
  } catch (e) {
    console.error("Smoke tests error", e);
  }
}

if (typeof window !== "undefined") {
  setTimeout(__runSmokeTests, 0);
}
