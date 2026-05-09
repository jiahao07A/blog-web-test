import Link from "next/link";
import Image from "next/image";
import type { PostMeta } from "@/content/types";

type PostCardProps = {
  post: PostMeta;
  priority?: boolean;
};

export function PostCard({ post, priority = false }: PostCardProps) {
  return (
    <article className="card group overflow-hidden">
      {post.cover ? (
        <div className="relative h-48 w-full overflow-hidden border-b border-[var(--line)]">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-700 group-hover:scale-105"
            priority={priority}
          />
        </div>
      ) : null}
      <div className="p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{new Date(post.date).toLocaleDateString("zh-CN")}</p>
        <h3 className="mt-3 font-[var(--font-heading)] text-3xl leading-none tracking-tight">{post.title}</h3>
        <p className="mt-4 text-sm/7 text-[var(--muted)]">{post.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/tags/${encodeURIComponent(tag)}`}
              className="rounded-full border border-[var(--line)] px-2.5 py-1 text-xs text-[var(--muted)]"
            >
              #{tag}
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-[var(--accent)]">
            进入正文
          </Link>
        </div>
      </div>
    </article>
  );
}
