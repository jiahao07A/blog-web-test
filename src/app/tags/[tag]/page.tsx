import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { contentSource } from "@/content/adapters/mdx-adapter";

type PageProps = {
  params: Promise<{ tag: string }>;
};

export async function generateStaticParams() {
  const tags = await contentSource.listTags();
  return tags.map((tag) => ({ tag: encodeURIComponent(tag.name) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);

  return {
    title: `#${decoded}`,
    description: `标签 ${decoded} 下的文章列表。`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const posts = await contentSource.listPosts();
  const filtered = posts.filter((post) => post.tags.includes(decoded));

  if (filtered.length === 0) {
    notFound();
  }

  return (
    <main className="pb-24 pt-16">
      <section className="card p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Tag</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-5xl font-semibold leading-none tracking-tight md:text-6xl">
          #{decoded}
        </h1>
        <p className="mt-4 text-[var(--muted)]">共 {filtered.length} 篇文章</p>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((post) => (
          <PostCard key={post.slug} post={post} priority={false} />
        ))}
      </section>
    </main>
  );
}
