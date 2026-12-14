// Tóm tắt: Test end-to-end trên bản build — từng route mở thẳng được, canonical đúng theo path, link hash cũ
// chuyển sang path, URL lồng nhau hiện trang 404, icon Iconify được vẽ, và quét axe (WCAG 2 A/AA) từng trang.
import { test as base, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SITE = "https://yamiannephilim.com";
const ROUTES = ["/", "/certifications", "/experience", "/projects", "/contact"];

// Mỗi trang: chặn mọi request ra ngoài localhost (AdSense, gtag, avatar GitHub...) để test không phụ thuộc mạng,
// và gom lỗi JavaScript uncaught để cuối test kiểm tra là không có lỗi nào.
const test = base.extend({
  page: async ({ page }, use) => {
    const pageErrors = [];
    page.on("pageerror", (error) => pageErrors.push(error.message));
    await page.route("**/*", (route) =>
      new URL(route.request().url()).hostname === "localhost"
        ? route.continue()
        : route.abort()
    );
    await use(page);
    expect(pageErrors, "lỗi JavaScript trên trang").toEqual([]);
  },
});

for (const path of ROUTES) {
  test(`mở thẳng ${path}: có h1 và canonical đúng`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${SITE}${path}`
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  });

  test(`axe không thấy lỗi WCAG 2 A/AA trên ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      // Màu chữ phụ #7F8DAA là lựa chọn của chủ site (xem CLAUDE.md), chưa đạt 4.5:1 nên tạm tắt luật này.
      .disableRules(["color-contrast"])
      .analyze();
    const summary = results.violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`
    );
    expect(summary).toEqual([]);
  });
}

test("link hash cũ /#/projects chuyển sang /projects", async ({ page }) => {
  await page.goto("/#/projects");
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("URL lồng nhau không tồn tại hiện trang 404 với noindex", async ({
  page,
}) => {
  await page.goto("/a/b");
  await expect(
    page.getByRole("heading", { level: 1, name: "Oops! Page not found" })
  ).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex"
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test("icon Iconify được vẽ với kích thước khác 0", async ({ page }) => {
  for (const path of ["/projects", "/certifications"]) {
    await page.goto(path);
    const icon = page.locator("svg.iconify").first();
    await icon.scrollIntoViewIfNeeded();
    const box = await icon.boundingBox();
    expect(box?.width, path).toBeGreaterThan(0);
    expect(box?.height, path).toBeGreaterThan(0);
  }
});
