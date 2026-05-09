import type { PostDetail } from "@/content/types";

export function PostContent({ post }: { post: PostDetail }) {
  const Content = post.content;

  return (
    <article className="card mx-auto max-w-3xl p-7 md:p-12">
      <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">{new Date(post.date).toLocaleDateString("zh-CN")}</p>
      <h1 className="mt-3 font-[var(--font-heading)] text-5xl font-semibold leading-[0.92] tracking-tight md:text-6xl">
        {post.title}
      </h1>
      <p className="mt-5 max-w-2xl text-[var(--muted)]">{post.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--muted)]">
            #{tag}
          </span>
        ))}
      </div>
      <div className="prose mt-12 max-w-none">
        <Content />
      </div>
    </article>
  );
}
