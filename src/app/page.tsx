import { FeaturedPosts } from "@/components/featured-posts";
import { Hero } from "@/components/hero";
import { contentSource } from "@/content/adapters/mdx-adapter";

export default async function HomePage() {
  const posts = await contentSource.listPosts();
  const featured = posts.filter((post) => post.featured).slice(0, 4);

  return (
    <main className="pb-24 pt-10 md:pt-16">
      <Hero />
      <section className="mt-14 md:mt-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">Featured Notes</p>
            <h2
              className="font-[var(--font-heading)] text-4xl font-semibold leading-none tracking-tight md:text-5xl"
            >
              近期精选
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--muted)]">
            以可读性和动效节奏为第一原则，保持内容密度与视觉呼吸平衡。
          </p>
        </div>
        <FeaturedPosts posts={featured} />
      </section>
    </main>
  );
}
