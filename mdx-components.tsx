import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children, ...props }) => (
      <h2 className="mt-14 text-3xl font-semibold tracking-tight" {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }) => (
      <h3 className="mt-10 text-2xl font-semibold tracking-tight" {...props}>
        {children}
      </h3>
    ),
    p: ({ children, ...props }) => (
      <p className="mt-6 text-base/8 text-[var(--muted)]" {...props}>
        {children}
      </p>
    ),
    a: ({ href, children, ...props }) => {
      if (!href) {
        return (
          <a className="text-[var(--accent)] underline underline-offset-4" {...props}>
            {children}
          </a>
        );
      }

      if (href.startsWith("/")) {
        return (
          <Link href={href} className="text-[var(--accent)] underline underline-offset-4" {...props}>
            {children}
          </Link>
        );
      }

      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--accent)] underline underline-offset-4"
          {...props}
        >
          {children}
        </a>
      );
    },
    blockquote: ({ children, ...props }) => (
      <blockquote
        className="mt-8 border-l-4 border-[var(--accent)]/40 bg-[var(--panel)] p-5 italic text-[var(--ink)]"
        {...props}
      >
        {children}
      </blockquote>
    ),
    code: ({ children, ...props }) => (
      <code className="rounded bg-[var(--panel)] px-1.5 py-0.5 text-sm text-[var(--ink)]" {...props}>
        {children}
      </code>
    ),
    ...components,
  };
}
