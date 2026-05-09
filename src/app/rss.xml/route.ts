import { contentSource } from "@/content/adapters/mdx-adapter";
import { siteConfig } from "@/lib/site-config";

export async function GET() {
  const posts = await contentSource.listPosts();

  const items = posts
    .map(
      (post) => `
      <item>
        <title><![CDATA[${post.title}]]></title>
        <description><![CDATA[${post.description}]]></description>
        <link>${siteConfig.siteUrl}/blog/${post.slug}</link>
        <guid>${siteConfig.siteUrl}/blog/${post.slug}</guid>
        <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      </item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title><![CDATA[${siteConfig.name}]]></title>
  <description><![CDATA[${siteConfig.description}]]></description>
  <link>${siteConfig.siteUrl}</link>
  ${items}
</channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
