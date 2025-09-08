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
    // Fallback to empty data if YAML fails
    console.error("Frontmatter YAML parse error", e);
    data = {};
  }
  return { data, content: body.trim() };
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
  const tags = Array.isArray((data as any).tags) ? (data as any).tags : [];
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
  const stack = Array.isArray((data as any).stack) ? (data as any).stack : [];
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
