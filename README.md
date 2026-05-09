# LP Blog Web

一个个人使用的高审美博客网站，基于 Next.js App Router + TypeScript + MDX，支持丝滑交互、SEO、RSS 和可迁移的内容适配层。

## 技术栈

- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4 + 自定义 Design Tokens
- Motion + GSAP + Lenis
- MDX 内容系统 + Zod frontmatter 校验
- SEO: Metadata API + sitemap + RSS + 动态 OG 图
- Vercel Analytics + Speed Insights
- Playwright E2E

## 快速开始

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

3. 启动开发

```bash
npm run dev
```

4. 生产构建

```bash
npm run build
npm run start
```

## 内容管理

文章放在 `content/*.mdx`，文件名即 slug。

frontmatter 必填字段：

- `title`
- `description`
- `date`（ISO 字符串）
- `tags`（字符串数组）

可选字段：

- `cover`
- `draft`
- `featured`

## 路由

- `/`
- `/blog`
- `/blog/[slug]`
- `/tags`
- `/tags/[tag]`
- `/about`
- `/rss.xml`
- `/sitemap.xml`
- `/og?title=...`

## 质量检查

```bash
npm run lint
npm run typecheck
npm run build
```

E2E 测试：

```bash
npx playwright install
npm run test:e2e
```

## 未来迁移 CMS

内容访问通过 `ContentSourceAdapter` 抽象，当前实现为 `MdxAdapter`。
后续可新增 `NotionAdapter` 或 `SanityAdapter`，页面层无需重写。
