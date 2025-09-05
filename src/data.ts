export const profile = {
  name: "Mauli Yogi",
  headline: "UAV & GIS Specialist",
  summary:
    "UAV operations and GIS analysis specialist. I also leverage AI to build and code automation that simplifies workflows and improves traceability across mapping pipelines.",
  location: "Central Kalimantan, Indonesia",
  avatarUrl:
    "https://api.dicebear.com/9.x/initials/svg?seed=Mauli%20Yogi&scale=80&fontWeight=700&backgroundType=gradientLinear",
  links: {
    email: "mauliyogi@gmail.com",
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
    },
    {
      title: "Bulk QR Web",
      stack: ["Web", "QR", "Automation"],
      status: "Shipped",
      problem: "Generating many QR codes manually is tedious.",
      approach:
        "I built a web app to batch create and download QR codes for asset tagging.",
      impact: "Speeds up labeling for large inventories.",
      description: "Web tool to generate and download QR codes in bulk.",
      link: "#",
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
      description: "Scans mission folders and BIN logs to produce clean geotag CSVs.",
      link: "#",
    },
    {
      title: "Batch Import Raw (Metashape Plugin)",
      stack: ["Python", "Agisoft Metashape"],
      status: "Shipped",
      problem: "Importing flights and references chunk‑by‑chunk wastes time.",
      approach:
        "I wrote a plugin that creates chunks per flight, attaches reference CSV, maps XYZ/Yaw/Pitch/Roll, auto‑names chunks, and saves the project.",
      impact: "Removes repetitive import work and naming mistakes.",
      description: "Plugin to batch import flights and references into Metashape projects.",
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
      description: "ArcMap plugin that loads overlays and exports CarryMap automatically.",
      link: "#",
    },
    {
      title: "Spot Spray Planner",
      stack: ["Mission Planner", "Python"],
      status: "In Progress",
      problem: "Need precise spot spraying with minimal chemical use.",
      approach:
        "Generates Mission Planner .waypoints with servo control to target spray zones.",
      impact: "Improves accuracy and reduces spray time.",
      description: "Tool to create waypoint files for targeted spray missions.",
    },
  ],
  analytics: [
    {
      title: "Mapping Coverage",
      description: "Areas mapped per month and platform flight hours.",
    },
    {
      title: "Spot Spray Effectiveness",
      description: "Chemical usage vs. manual methods across treatments.",
    },
    {
      title: "UAV Fleet Reliability",
      description: "Maintenance cycles vs. mission success rate.",
    },
  ],
};

export const builds = profile.automationTools;
export const analytics = profile.analytics;

export const notes = [
  {
    title: "Batch Geotagger",
    summary: "Mismatch detection + CSV export",
    tags: ["Python", "Mission Planner"],
    date: "2024-01-01",
  },
  {
    title: "Metashape plugin",
    summary: "Chunk creation + pose mapping",
    tags: ["Python", "Metashape"],
    date: "2024-01-02",
  },
  {
    title: "Spot Spray Planner",
    summary: ".waypoints + servo control",
    tags: ["Mission Planner", "Python"],
    date: "2024-01-03",
  },
  {
    title: "Mapping UAV build",
    summary: "Endurance, link budget, coverage math",
    tags: ["UAV"],
    date: "2024-01-04",
  },
  {
    title: "Monitoring system",
    summary: "Schema, ingestion, QA flags, alerting",
    tags: ["GIS", "LLM"],
    date: "2024-01-05",
  },
];

