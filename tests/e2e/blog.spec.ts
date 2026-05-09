import { test, expect } from "@playwright/test";

test("homepage renders hero and featured cards", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "为长期创作设计的 高颜值博客系统" })).toBeVisible();
  await expect(page.getByText("近期精选")).toBeVisible();
});

test("blog index shows posts and can open detail", async ({ page }) => {
  await page.goto("/blog");
  await expect(page.getByRole("heading", { name: "文章归档" })).toBeVisible();
  await page.getByRole("link", { name: "进入正文" }).first().click();
  await expect(page.locator("article")).toBeVisible();
});

test("rss and sitemap should return valid payload", async ({ request }) => {
  const rss = await request.get("/rss.xml");
  expect(rss.ok()).toBeTruthy();
  await expect(await rss.text()).toContain("<rss version=\"2.0\">");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  await expect(await sitemap.text()).toContain("<urlset");
});
