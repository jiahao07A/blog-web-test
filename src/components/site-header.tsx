import Link from "next/link";
import type { Route } from "next";
import { MobileNav } from "@/components/mobile-nav";
import { siteConfig } from "@/lib/site-config";

const links = [
  { href: "/blog", label: "博客" },
  { href: "/tags", label: "标签" },
  { href: "/about", label: "关于" },
] satisfies Array<{ href: Route; label: string }>;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)]/80 bg-[color:color-mix(in_srgb,var(--bg)_84%,white_16%)]/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-[min(1120px,92vw)] items-center justify-between">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-[var(--font-heading)] text-3xl font-semibold leading-none tracking-tight">
            {siteConfig.brandShort}
          </span>
          <span className="text-[10px] uppercase tracking-[0.24em] text-[var(--muted)] transition group-hover:text-[var(--ink)]">
            Studio Blog
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <MobileNav links={links} />
        </div>
      </div>
    </header>
  );
}
