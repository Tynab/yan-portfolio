// Tóm tắt: Cấu hình Playwright cho test end-to-end (e2e/) chạy trên bản build production qua `vite preview`.
// Chạy: npm run build && npx playwright install chromium && npm run test:e2e. CI chạy ở job riêng.
import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Không retry: test chập chờn phải được sửa tận gốc, không che đi.
  retries: 0,
  reporter: process.env.CI
    ? [["github"], ["list"], ["html", { open: "never" }]]
    : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    // Splash (nếu bật) bỏ qua khi người dùng chọn giảm chuyển động.
    reducedMotion: "reduce",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // vite preview phục vụ build/ và trả index.html cho path lạ, giống fallback SPA của Cloudflare Pages.
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
