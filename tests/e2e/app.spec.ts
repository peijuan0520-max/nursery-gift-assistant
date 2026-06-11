import { expect, test } from "@playwright/test";

const pages = [
  { path: "/?page=finder", heading: "给每个成长阶段，找到刚刚好的礼物。" },
  { path: "/?page=recommendations", heading: "为 1-3 岁宝宝找到 12 个高匹配礼物" },
  { path: "/?page=detail", heading: "云朵感官积木套装" },
  { path: "/?page=dashboard", heading: "你的育儿礼物助手" }
];

test.describe("Nursery gift assistant E2E", () => {
  for (const pageInfo of pages) {
    test(`renders ${pageInfo.path}`, async ({ page }) => {
      await page.goto(pageInfo.path);
      await expect(page.getByRole("heading", { name: pageInfo.heading })).toBeVisible();
      await expect(page.locator(".top-nav")).toBeVisible();
    });
  }

  test("matches the main gift finder flow", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /开始智能匹配/ }).click();
    await expect(page).toHaveURL(/page=recommendations/);
    await expect(page.getByRole("heading", { name: "为 1-3 岁宝宝找到 12 个高匹配礼物" })).toBeVisible();

    await page.getByRole("button", { name: "查看解析" }).first().click();
    await expect(page).toHaveURL(/page=detail/);
    await expect(page.getByRole("heading", { name: "云朵感官积木套装" })).toBeVisible();

    await page.getByRole("button", { name: "加入成长计划" }).click();
    await expect(page).toHaveURL(/page=dashboard/);
    await expect(page.getByRole("heading", { name: "你的育儿礼物助手" })).toBeVisible();
  });

  test("navigates between dashboard and recommendations", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop navigation is hidden on mobile");

    await page.goto("/?page=dashboard");

    await page.getByRole("button", { name: "查看推荐" }).click();
    await expect(page).toHaveURL(/page=recommendations/);
    await expect(page.getByText("云朵感官积木套装")).toBeVisible();

    await page.getByRole("button", { name: "家长助手" }).click();
    await expect(page).toHaveURL(/page=dashboard/);
  });

  test("falls back to finder for unknown pages", async ({ page }) => {
    await page.goto("/?page=unknown");
    await expect(page.getByRole("heading", { name: "给每个成长阶段，找到刚刚好的礼物。" })).toBeVisible();
  });

  test("keeps the mobile layout usable", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile-only responsive assertion");

    await page.goto("/");
    await expect(page.getByRole("button", { name: "打开菜单" })).toBeVisible();
    await expect(page.locator(".desktop-nav")).toBeHidden();
    await expect(page.getByLabel("礼品查找表单")).toBeVisible();
    await expect(page.getByRole("button", { name: "生成推荐" })).toBeVisible();
  });
});
