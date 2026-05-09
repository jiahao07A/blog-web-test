import { z } from "zod";

export const postMetaSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().min(1),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
  slug: z.string().min(1),
  featured: z.boolean().default(false),
});

export type PostMeta = z.infer<typeof postMetaSchema>;

export type PostDetail = PostMeta & {
  content: React.ComponentType;
  readingTimeText: string;
};

export type TagSummary = {
  name: string;
  count: number;
};

export interface ContentSourceAdapter {
  listPosts(): Promise<PostMeta[]>;
  getPostBySlug(slug: string): Promise<PostDetail | null>;
  listTags(): Promise<TagSummary[]>;
}
