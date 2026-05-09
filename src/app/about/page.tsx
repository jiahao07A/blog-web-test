import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "关于这个博客的设计和工程方法。",
};

export default function AboutPage() {
  return (
    <main className="pb-24 pt-16">
      <article className="card mx-auto max-w-3xl p-8 md:p-12">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">About</p>
        <h1 className="mt-2 font-[var(--font-heading)] text-5xl font-semibold leading-none tracking-tight md:text-6xl">
          设计是系统，不是装饰
        </h1>
        <div className="prose mt-8 max-w-none">
          <p>
            这个站点遵循“先结构，再动效；先阅读，再炫技”的原则。所有视觉表达都服务于信息层级与阅读节奏。
          </p>
          <p>
            技术栈采用 Next.js App Router + TypeScript + MDX，围绕高性能输出与细腻交互体验构建。
          </p>
          <p>
            在动效策略上，默认使用 Motion 与 CSS 实现过渡，局部场景才引入 GSAP，避免全站动画开销。
          </p>
        </div>
      </article>
    </main>
  );
}
