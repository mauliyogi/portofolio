import YAML from "yaml";

export type PostMeta = {
  id: string;
  title: string;
  date: string; // ISO
  tags: string[];
  excerpt?: string;
};

export type PostDoc = PostMeta & { content: string };

export type ProjectMeta = {
  id: string;
  title: string;
  tag: string;
  status?: string;
  stack?: string[];
  summary?: string; // used on cards
  details?: string;
  link?: string;
  cover?: string;
};

export type ProjectDoc = ProjectMeta & { content: string };

function parseFrontmatter<T>(raw: string): { data: T; content: string } {
  // Support classic YAML frontmatter delimited by ---
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {} as any, content: raw.trim() };
  const yamlText = m[1];
  const body = m[2] || "";
  let data: any = {};
  try {
    data = YAML.parse(yamlText) || {};
  } catch (e) {
    console.error("Frontmatter YAML parse error", e);
    // Try a relaxed parse by quoting values that contain colons
    try {
      const fixed = quoteProblematicValues(yamlText);
      data = YAML.parse(fixed) || {};
    } catch (e2) {
      console.error("Relaxed YAML parse also failed", e2);
      data = {};
    }
  }
  return { data, content: body.trim() };
}

function quoteProblematicValues(src: string): string {
  const lines = src.split(/\r?\n/);
  const out = lines.map((line) => {
    // Match key: value
    const m = line.match(/^\s*([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!m) return line;
    const key = m[1];
    let val = m[2];
    if (!val) return line;
    // Don't touch block scalars or already quoted/collection values
    const first = val.trim()[0];
    if (first === '|' || first === '>' || first === '[' || first === '{' || first === '"' || first === "'") return line;
    // If value contains a colon followed by space, quote it
    if (/:\s/.test(val)) {
      const escaped = val.replace(/"/g, '\\"');
      return `${key}: "${escaped}"`;
    }
    return line;
  });
  return out.join("\n");
}

// Import all markdown as raw strings at build-time
const postFiles = import.meta.glob("/content/posts/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const projectFiles = import.meta.glob("/content/projects/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function filenameId(path: string): string {
  return path.split("/").pop()!.replace(/\.md$/i, "");
}

function toPost(path: string, raw: string): PostDoc {
  const { data, content } = parseFrontmatter<PostMeta>(raw);
  const id = (data as any).id || filenameId(path);
  const title = (data as any).title || id;
  const date = (data as any).date || new Date().toISOString().slice(0, 10);
  const tagsRaw = (data as any).tags;
  const tags = normalizeStringArray(tagsRaw);
  let excerpt: string | undefined = (data as any).excerpt;
  if (!excerpt) {
    const firstPara = content.split(/\n\s*\n/)[0] || "";
    excerpt = firstPara.replace(/[#*_`>\[\]()]/g, "").slice(0, 240).trim();
  }
  return { id, title, date, tags, excerpt, content };
}

function toProject(path: string, raw: string): ProjectDoc {
  const { data, content } = parseFrontmatter<ProjectMeta>(raw);
  const id = (data as any).id || filenameId(path);
  const title = (data as any).title || id;
  const tag = (data as any).tag || "Project";
  const status = (data as any).status;
  const stack = normalizeStringArray((data as any).stack);
  const summary = (data as any).summary;
  const details = (data as any).details;
  const link = (data as any).link;
  const cover = (data as any).cover;
  return { id, title, tag, status, stack, summary, details, link, cover, content };
}

export const allPosts: PostDoc[] = Object.entries(postFiles)
  .map(([p, raw]) => toPost(p, raw))
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const allProjects: ProjectDoc[] = Object.entries(projectFiles)
  .map(([p, raw]) => toProject(p, raw));

export function getPostById(id: string): PostDoc | undefined {
  return allPosts.find((p) => p.id === id);
}

export function getProjectById(id: string): ProjectDoc | undefined {
  return allProjects.find((p) => p.id === id);
}

function normalizeStringArray(v: any): string[] {
  if (Array.isArray(v)) return v.map((x) => String(x)).filter((x) => x.length);
  if (typeof v === 'string') {
    const s = v.trim();
    if (!s) return [];
    const parts = s.includes(',') ? s.split(',') : s.split(/\s+/);
    return parts.map((x) => x.trim()).filter(Boolean);
  }
  return [];
}
