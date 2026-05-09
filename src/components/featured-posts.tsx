"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { PostMeta } from "@/content/types";

type FeaturedPostsProps = {
  posts: PostMeta[];
};

export function FeaturedPosts({ posts }: FeaturedPostsProps) {
  const items = useMemo(() => posts.slice(0, 4), [posts]);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((post, index) => (
        <motion.article
          key={post.slug}
          className="card group relative overflow-hidden p-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ delay: index * 0.08, duration: 0.45, ease: "easeOut" }}
          whileHover={{ y: -4 }}
        >
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[var(--accent)]/15 blur-2xl transition-opacity group-hover:opacity-100" />
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{new Date(post.date).toLocaleDateString("zh-CN")}</p>
          <h3 className="mt-3 font-[var(--font-heading)] text-3xl leading-none tracking-tight">{post.title}</h3>
          <p className="mt-4 line-clamp-3 text-sm/7 text-[var(--muted)]">{post.description}</p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--muted)]">
                  #{tag}
                </span>
              ))}
            </div>
            <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-[var(--accent)]">
              阅读
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
