import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tóm tắt: Cấu hình Vite — base tuyệt đối "/", output vào build/ và cấu hình Vitest.
// Component có JSX dùng đuôi .jsx nên plugin-react xử lý trực tiếp, không cần plugin tự viết để đọc JSX trong .js.
export default defineConfig({
  plugins: [react()],
  // base "/" vì dùng BrowserRouter: asset phải là đường dẫn tuyệt đối, nếu không URL lồng nhau
  // (vd. /a/b) sẽ tải /a/assets/... và trắng trang. outDir "build" là thư mục Cloudflare Pages kỳ vọng.
  base: "/",
  build: { outDir: "build" },
  server: { port: 3000 },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    // Chỉ test unit trong src/; test end-to-end (e2e/) chạy bằng Playwright.
    include: ["src/**/*.test.{js,jsx}"],
  },
});
