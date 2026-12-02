import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const COVERS: string[] = ["guide", "shop", "inventory", "dashboard", "board", "chat", "cms", "mobile"];

export type ProjectCover = "guide" | "shop" | "inventory" | "dashboard" | "board" | "chat" | "cms" | "mobile";

export type Metric = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  stack: string[];
  github?: string;
  backend?: string;
  live?: string;
  /** Up to three headline numbers shown on the project card. */
  metrics: Metric[];
  cover: ProjectCover;
  order: number;
  body: string;
};

const DIR = path.join(process.cwd(), "src/content/projects");

function required(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Project "${file}" is missing "${key}" in its frontmatter.`);
  }
  return value;
}

function parseMetrics(raw: unknown, file: string): Metric[] {
  if (raw === undefined) return [];
  if (!Array.isArray(raw) || raw.length > 3) {
    throw new Error(`Project "${file}": "metrics" must be a list of at most three { value, label } items.`);
  }
  return raw.map((m) => {
    const { value, label } = (m ?? {}) as Record<string, unknown>;
    if (value === undefined || typeof label !== "string") {
      throw new Error(`Project "${file}": each metric needs a "value" and a "label".`);
    }
    return { value: String(value), label };
  });
}

// Read synchronously: the files are part of the build, so pages stay fully static.
function load(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const cover = data.cover as ProjectCover;
      if (!COVERS.includes(cover)) {
        throw new Error(`Project "${file}" has an unknown cover "${String(data.cover)}".`);
      }
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: required(data, "title", file),
        kind: required(data, "kind", file),
        summary: required(data, "summary", file),
        stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
        github: data.github || undefined,
        backend: data.backend || undefined,
        live: data.live || undefined,
        metrics: parseMetrics(data.metrics, file),
        cover,
        order: Number(data.order ?? 99),
        body: content,
      };
    })
    .sort((a, b) => a.order - b.order);
}

const projects = load();

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
