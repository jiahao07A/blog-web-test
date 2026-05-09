import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { contentSource } from "@/content/adapters/mdx-adapter";

export const metadata: Metadata = {
  title: "Blog",
  description: "所有博客文章，按时间倒序展示。",
};

export default async function BlogIndexPage() {
  const posts = await contentSource.listPosts();

  if (posts.length === 0) {
    notFound();
  }

  return (
    <main className="pb-24 pt-16">
      <section className="card p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Archive</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-5xl font-semibold leading-none tracking-tight md:text-6xl">
          文章归档
        </h1>
        <p className="mt-4 max-w-2xl text-[var(--muted)]">
          以内容优先、体验优先的方式记录关于前端设计、动效系统与工程实践的观察。
        </p>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} priority={false} />
        ))}
      </section>
    </main>
  );
}
