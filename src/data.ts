import { Youtube } from "lucide-react";

export const profile = {
  name: "Mauli Yogi",
  headline: "UAV & GIS Specialist",
  summary:
    "I run end-to-end aerial mapping — from mission planning to processing and QA — and build tools and scripts that remove repetitive steps, speed delivery, and improve traceability.",
  story:
    "I am a UAV and GIS specialist based in Central Kalimantan, Indonesia. I manage the full aerial mapping workflow—from mission planning and drone operations to data processing, QA, and delivery. I assemble and maintain both fixed-wing and quadcopter UAV platforms for plantation monitoring and spot spraying, and I develop custom tools in Python to remove repetitive steps in Metashape, ArcMap, and mission planning. Many of these tools were built with the help of AI technologies, which I use to accelerate coding, improve reliability, and design smarter workflows. By combining UAV operations, GIS expertise, and AI-assisted development, I cut hours of manual effort down to minutes, improve data accuracy, and deliver consistent, decision-ready outputs that support large-scale plantation management.",
  // Place your photo at public/avatar.jpg (or update this path)
  avatarUrl: "/avatar.jpg",
  links: {
    email: "mauliyogi@gmail.com",
    phone: "+62 821-5483-4015",
    linkedin: "https://www.linkedin.com/in/mauliyogi",
    github: "https://github.com/mauliyogi",
    coffee: "https://ko-fi.com/mauliyogi",
    Youtube: "https://www.youtube.com/@mauliyogi",
    cv: "/resume.pdf",
    // Optional: paste your form endpoint to enable POST submissions
    // Example: "https://formspree.io/f/abc12345" or a Getform URL
    contactForm: "",
  },
  skills: [
    "UAV Operations",
    "Aerial Mapping",
    "Photogrammetry",
    "GIS Analysis",
    "Remote Sensing",
    "Data QA",
    "Automation",
    "Python",
    "TypeScript",
    "LLM / AI",
  ],
};

export type Experience = {
  role: string;
  company: string;
  start: string;
  end: string;
  location: string;
  description?: string;
  bullets?: string[];
  stack?: string[];
  impact?: string[];
};

export const experiences: Experience[] = [
  {
    role: "UAV Pilot (GIS)",
    company: "PT. Sawit Sumbermas Sarana Tbk",
    start: "2021",
    end: "Present",
    location: "Pangkalan Bun, Indonesia",
    description:
      "I own end-to-end mapping operations: mission planning, data capture, processing, QA, and delivery. I also build the tools and scripts used by the team and maintain the fixed-wing and spray platforms used in production.",
    bullets: [
      "Capture aerial imagery and video for plantation monitoring.",
      "Convert imagery to orthomosaics and decision-ready maps.",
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
      "Reduced geotag/import prep from hours to minutes via custom tools and scripts.",
      "Improved geotag accuracy by auto-trimming off-mission test frames.",
      "Standardized CarryMap packaging with consistent symbology and labels.",
      "Faster spray planning through auto .waypoints generation.",
    ],
  },
  {
    role: "Accounting Staff",
    company: "PT. Media Palangka Pambelum",
    start: "2017",
    end: "2019",
    location: "Pangkalan Bun, Indonesia",
    bullets: [
      "Maintained accounts and fixed assets.",
      "Reconciled discrepancies and produced financial reports.",
      "Handled end-to-end accounting cycles and statements.",
    ],
  },
  {
    role: "Administration Staff",
    company: "PT. Media Kalimantan Mandiri",
    start: "2017",
    end: "2017",
    location: "Pangkalan Bun, Indonesia",
    bullets: [
      "Optimized initiatives with the marketing team.",
      "Managed records and databases.",
      "Processed payments and updated accounts.",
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
];

export type Education = {
  school: string;
  degree: string;
  start: string;
  end: string;
};

export const education: Education[] = [
  { school: "Universitas Terbuka", degree: "Bachelor of Arts - English Language and Literature", start: "2016", end: "2020" },
  { school: "SMKN 1 Pangkalan Bun", degree: "High School Diploma - Information Technology", start: "2012", end: "2015" },
];

export type Certification = { name: string; issued: string };
export const certifications: Certification[] = [
  { name: "EF SET English Certificate (C2 Proficient)", issued: "Jul 2020" },
  { name: "APDI Remote Pilot Certification", issued: "Jul 2025" },
];

export type Project = {
  id: string;
  title: string;
  tag: string;
  status?: string;
  description: string;
  details?: string;
  stack: string[];
  link?: string;
  cover?: string;
};

export const projects: Project[] = [
  {
    id: "fixed-wing",
    title: "Fixed-Wing UAV for Aerial Mapping",
    tag: "Hardware",
    status: "Shipped",
    description:
      "Long-endurance mapping platform with stable telemetry and mapping payload.",
    details:
      "~50 min flight (30% reserve), ~250 ha/flight, 35 km distance, up to 12 km telemetry in flat terrain.",
    stack: ["UAV", "Assembly", "Tuning"],
  },
  {
    id: "spraying-drone",
    title: "Spraying Drone",
    tag: "Hardware",
    status: "Shipped",
    description:
      "Servo-controlled pump integration compatible with Mission Planner commands for precise spot spraying.",
    details: "~20 min flight, 10 L capacity, reduced chemical use and drift.",
    stack: ["UAV", "Assembly", "Spray System"],
  },
  {
    id: "spot-spray-planner",
    title: "Spot Spray Planner",
    tag: "Tool",
    status: "Shipped",
    description:
      "Turn SHP/DBF targets into precise Mission Planner .waypoints with open/loiter/close sequences for accurate spot spraying.",
    details:
      "Reads field polygons/points, applies safe offsets and pattern spacing, sets altitude/speed defaults, and exports ready-to-fly .waypoints files in seconds.",
    stack: ["Mission Planner", "Python", "GIS"],
  },
  {
    id: "bulk-qr",
    title: "Bulk QR Code Web App",
    tag: "Web",
    status: "Shipped",
    description:
      "Generates bulk QR codes linked to server data with CSV import/export to speed map verification.",
    stack: ["TypeScript", "Web"],
  },
  // Extra items for Projects page
  {
    id: "batch-geotagger",
    title: "Batch Geotagger",
    tag: "Desktop",
    description:
      "Scan mission folders, pair photos with BIN logs, trim test shots, export clean CSV for Metashape.",
    stack: ["Python", "EXE"],
  },
  {
    id: "metashape-import",
    title: "Metashape Batch Import Plugin",
    tag: "Plugin",
    description:
      "Create chunks per flight, attach references, map XYZ/YPR, auto-name chunks, and save project.",
    stack: ["Python", "Metashape"],
  },
  {
    id: "cmf-automation",
    title: "CarryMap Packaging Tool",
    tag: "Plugin",
    description:
      "ECW-driven templates: load SHPs, apply symbology/labels/queries, set MXD, export.",
    stack: ["Python", "ArcMap"],
  },
  {
    id: "uav-monitoring",
    title: "UAV Monitoring System",
    tag: "Web",
    status: "In Progress",
    description:
      "Unified tracking for flights, processing, QA flags, and outputs with alerts and dashboards.",
    stack: ["AI", "Web"],
  },
];

export type Post = {
  id: string;
  title: string;
  date: string; // ISO
  excerpt: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    id: "uav-monitoring-design",
    title: "Designing a UAV Monitoring Dashboard",
    date: "2025-07-22",
    excerpt:
      "What to track across flights, processing, QA, and outputs — and how alerts reduce downtime.",
    tags: ["UAV", "Web", "Monitoring"],
  },
  {
    id: "mission-planner-waypoints-guide",
    title: "Mission Planner: From Survey to Waypoints",
    date: "2025-07-15",
    excerpt:
      "A practical guide to planning, altitude selection, overlap, and reliable .waypoints export.",
    tags: ["UAV", "Mission Planner", "Planning"],
  },
  {
    id: "metashape-batch-import",
    title: "Metashape: Batch Import Best Practices",
    date: "2025-07-08",
    excerpt:
      "Chunks per flight, clean references, consistent naming — and how a tiny plugin removes clicks.",
    tags: ["Metashape", "Tooling", "GIS"],
  },
  {
    id: "orthomosaic-qa-checklist",
    title: "Orthomosaic QA: My Checklist",
    date: "2025-06-28",
    excerpt:
      "Ground inspection, seam lines, water/vegetation artifacts, and metadata checks before delivery.",
    tags: ["QA", "Orthomosaic", "GIS"],
  },
  {
    id: "carrymap-automation",
    title: "CarryMap Packaging: One-Click Tooling",
    date: "2025-06-21",
    excerpt:
      "Parsing ECW names to load layers, apply symbology/labels, and export consistent CMF outputs with a single action.",
    tags: ["ArcMap", "Tooling", "CarryMap"],
  },
  {
    id: "photogrammetry-gsd-altitude",
    title: "Photogrammetry: Choosing Altitude for GSD",
    date: "2025-06-05",
    excerpt:
      "Relating altitude to ground sampling distance and when it's worth flying lower.",
    tags: ["UAV", "Photogrammetry", "Planning"],
  },
  {
    id: "terrain-and-contours",
    title: "Terrain & Contours: Practical Use Cases",
    date: "2025-05-30",
    excerpt:
      "How DTM and contours support road planning, drainage, and quick field estimates.",
    tags: ["DTM", "Contours", "GIS"],
  },
  {
    id: "slope-accessibility",
    title: "Slope & Accessibility Analysis",
    date: "2025-05-24",
    excerpt:
      "Using slope rasters to plan access routes, machinery limits, and safer operations.",
    tags: ["Slope", "Analysis", "GIS"],
  },
  {
    id: "flood-susceptibility-mapping",
    title: "Flood Susceptibility Mapping: Fast Signals",
    date: "2025-05-12",
    excerpt:
      "Combining terrain, historical water presence, and simple thresholds for early warnings.",
    tags: ["Flood", "Terrain", "GIS"],
  },
  {
    id: "spraying-drone-tuning",
    title: "Spraying Drone: Pump Control & Tuning Notes",
    date: "2025-04-10",
    excerpt:
      "Servo control, flow consistency, and mission steps that reduce drift and over-spray.",
    tags: ["UAV", "Spraying", "Tuning"],
  },
  {
    id: "pipeline-qc",
    title: "Aerial Mapping Pipeline: Where QC Saves Days",
    date: "2025-06-10",
    excerpt:
      "How I structure intake, processing, and QA to keep throughput predictable and reduce rework.",
    tags: ["GIS", "UAV", "Workflow"],
  },
  {
    id: "spray-planning",
    title: "Spot Spray Planning with .waypoints",
    date: "2025-05-18",
    excerpt:
      "Converting SHP/DBF into precise Mission Planner .waypoints with open/loiter/close sequences.",
    tags: ["UAV", "Mission Planner"],
  },
  {
    id: "batch-geotag",
    title: "Batch Geotagging: From Hours to Minutes",
    date: "2025-03-02",
    excerpt:
      "Pairing images with BIN logs, detecting CAM mismatch, trimming test shots — handled by a small tool.",
    tags: ["Python", "Tooling"],
  },
  {
    id: "qr-ops",
    title: "Bulk QR Codes for Field Ops",
    date: "2025-02-14",
    excerpt: "A tiny web app that speeds code generation for verification workflows.",
    tags: ["Web", "TypeScript"],
  },
];

