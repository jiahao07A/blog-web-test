"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import type { Route } from "next";

type MobileNavProps = {
  links: Array<{ href: Route; label: string }>;
};

export function MobileNav({ links }: MobileNavProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink)]"
          aria-label="打开菜单"
        >
          <span className="h-0.5 w-4 bg-current" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-x-4 top-20 z-50 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-4 shadow-lg">
          <Dialog.Title className="text-sm uppercase tracking-[0.18em] text-[var(--muted)]">Navigation</Dialog.Title>
          <nav className="mt-4 grid gap-2">
            {links.map((link) => (
              <Dialog.Close asChild key={link.href}>
                <Link href={link.href} className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-black/5">
                  {link.label}
                </Link>
              </Dialog.Close>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
