import path from "node:path";
import { promises as fs } from "node:fs";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { ContentSourceAdapter, PostDetail, PostMeta, TagSummary } from "@/content/types";
import { postMetaSchema } from "@/content/types";

const CONTENT_DIR = path.join(process.cwd(), "content");

async function readPostFiles() {
  const entries = await fs.readdir(CONTENT_DIR, { withFileTypes: true });
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"));
}

async function parsePostFile(filename: string): Promise<{ meta: PostMeta; raw: string } | null> {
  const fullPath = path.join(CONTENT_DIR, filename);
  const raw = await fs.readFile(fullPath, "utf8");
  const parsed = matter(raw);
  const slug = filename.replace(/\.mdx$/, "");

  const result = postMetaSchema.safeParse({
    ...parsed.data,
    slug,
  });

  if (!result.success) {
    const reasons = result.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ");
    throw new Error(`Invalid frontmatter in ${filename}: ${reasons}`);
  }

  if (result.data.draft) {
    return null;
  }

  return {
    meta: result.data,
    raw,
  };
}

async function importPostComponent(slug: string) {
  const mod = await import(`@content/${slug}.mdx`);
  return mod.default as React.ComponentType;
}

class MdxAdapter implements ContentSourceAdapter {
  async listPosts(): Promise<PostMeta[]> {
    const files = await readPostFiles();
    const parsed = await Promise.all(files.map((file) => parsePostFile(file.name)));

    return parsed
      .filter((item): item is { meta: PostMeta; raw: string } => item !== null)
      .map((item) => item.meta)
      .sort((a, b) => +new Date(b.date) - +new Date(a.date));
  }

  async getPostBySlug(slug: string): Promise<PostDetail | null> {
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
    let raw = "";

    try {
      raw = await fs.readFile(filePath, "utf8");
    } catch {
      return null;
    }

    const parsed = matter(raw);
    const validated = postMetaSchema.safeParse({
      ...parsed.data,
      slug,
    });

    if (!validated.success || validated.data.draft) {
      return null;
    }

    const content = await importPostComponent(slug);

    return {
      ...validated.data,
      content,
      readingTimeText: readingTime(parsed.content).text,
    };
  }

  async listTags(): Promise<TagSummary[]> {
    const posts = await this.listPosts();
    const map = new Map<string, number>();

    for (const post of posts) {
      for (const tag of post.tags) {
        map.set(tag, (map.get(tag) ?? 0) + 1);
      }
    }

    return [...map.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "zh-CN"));
  }
}

export const contentSource: ContentSourceAdapter = new MdxAdapter();
