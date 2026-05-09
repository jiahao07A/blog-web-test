"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import gsap from "gsap";

export function Hero() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ringRef.current) {
      return;
    }

    const tween = gsap.to(ringRef.current, {
      rotate: 360,
      duration: 36,
      repeat: -1,
      ease: "linear",
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="card relative overflow-hidden px-6 py-10 md:px-12 md:py-16">
      <div className="absolute -left-14 top-4 h-56 w-56 rounded-full bg-[var(--accent)]/20 blur-3xl" />
      <div className="absolute -right-12 bottom-3 h-52 w-52 rounded-full bg-[var(--accent-soft)]/18 blur-3xl" />
      <div
        ref={ringRef}
        className="absolute right-8 top-8 hidden h-28 w-28 rounded-full border border-dashed border-[var(--line)] md:block"
      />

      <motion.p
        className="relative text-xs uppercase tracking-[0.24em] text-[var(--muted)]"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Personal Studio Journal
      </motion.p>
      <motion.h1
        className="relative mt-4 max-w-4xl font-[var(--font-heading)] text-5xl font-semibold leading-[0.9] tracking-tight md:text-7xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.12 }}
      >
        为长期创作设计的
        <br />
        高颜值博客系统
      </motion.h1>
      <motion.p
        className="relative mt-6 max-w-2xl text-base/8 text-[var(--muted)] md:text-lg/8"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.22 }}
      >
        在优雅排版、丝滑动效和可维护工程之间建立平衡。每个模块都遵循“可读优先、性能优先、氛围优先”。
      </motion.p>
      <motion.div
        className="relative mt-8 flex flex-wrap items-center gap-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.34 }}
      >
        <Link
          href="/blog"
          className="inline-flex items-center rounded-full border border-[var(--ink)] bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
        >
          浏览博客
        </Link>
        <Link href="/about" className="inline-flex items-center rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-semibold">
          设计理念
        </Link>
      </motion.div>
    </section>
  );
}
