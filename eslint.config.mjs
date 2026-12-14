// Tóm tắt: Cấu hình ESLint 9 dạng flat config (thay .eslintrc.cjs + .eslintignore của ESLint 8).
// Quét mã nguồn React (.js/.jsx), file cấu hình và script Node; test được khai báo global của Vitest.
import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";

export default [
  { ignores: ["build/", "node_modules/", "assets-src/"] },
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    ...react.configs.flat.recommended,
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser },
    },
    settings: { react: { version: "detect" } },
    rules: {
      ...react.configs.flat.recommended.rules,
      "react/prop-types": "off",
    },
  },
  {
    files: ["src/**/*.{js,jsx}"],
    ...reactHooks.configs.flat.recommended,
  },
  {
    // Vitest cung cấp các global (test, expect, describe...) khi bật globals: true.
    files: ["**/*.test.{js,jsx}", "src/setupTests.js"],
    // Test chạy trong Node (đọc file bằng fs, process.cwd()).
    languageOptions: { globals: { ...globals.vitest, ...globals.node } },
  },
  {
    // File cấu hình và script chạy bằng Node (cú pháp ES module).
    files: ["*.{js,mjs}", "scripts/**/*.mjs", "e2e/**/*.js"],
    languageOptions: { sourceType: "module", globals: { ...globals.node } },
  },
  {
    // Script Node viết theo CommonJS (require).
    files: ["scripts/**/*.js"],
    languageOptions: { sourceType: "commonjs", globals: { ...globals.node } },
  },
];
