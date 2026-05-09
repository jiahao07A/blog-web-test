import type { Metadata } from "next";
import Link from "next/link";
import { contentSource } from "@/content/adapters/mdx-adapter";

export const metadata: Metadata = {
  title: "Tags",
  description: "按标签浏览文章。",
};

export default async function TagsPage() {
  const tags = await contentSource.listTags();

  return (
    <main className="pb-24 pt-16">
      <section className="card p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Taxonomy</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-5xl font-semibold leading-none tracking-tight md:text-6xl">
          标签索引
        </h1>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {tags.map((tag) => (
          <Link
            key={tag.name}
            href={`/tags/${encodeURIComponent(tag.name)}`}
            className="card group p-5 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">#{tag.name}</span>
              <span className="rounded-full border border-[var(--line)] px-2 py-1 text-xs text-[var(--muted)]">
                {tag.count}
              </span>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
}
