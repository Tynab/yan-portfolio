import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Tóm tắt: Cấu hình Vite — base tương đối, output vào build/ và cấu hình Vitest.
// Component có JSX dùng đuôi .jsx nên plugin-react xử lý trực tiếp, không cần plugin tự viết để đọc JSX trong .js.
export default defineConfig({
  plugins: [react()],
  // base tương đối + outDir "build": giữ nguyên đường dẫn asset và thư mục output mà Cloudflare Pages kỳ vọng.
  base: "./",
  build: { outDir: "build" },
  server: { port: 3000 },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
  },
});
