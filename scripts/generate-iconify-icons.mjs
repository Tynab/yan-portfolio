// Tóm tắt: Sinh dữ liệu SVG cho icon Iconify dùng trong site (thay script Iconify CDN tải icon lúc chạy).
// Đọc tên icon từ src/shared/opensource/projects.json (iconifyClass) và src/portfolio.js (iconifyClassname),
// ghi ra hai module trong src/components/iconifyIcon/ để mỗi trang chỉ tải icon của mình.
//
// Các package icon KHÔNG nằm trong package.json (chỉ cần khi sinh lại dữ liệu). Cài tạm rồi chạy:
//   npm i --no-save @iconify/utils @iconify-json/devicon @iconify-json/icon-park @iconify-json/logos \
//     @iconify-json/selfhst @iconify-json/simple-icons @iconify-json/skill-icons @iconify-json/vscode-icons
//   node scripts/generate-iconify-icons.mjs && npx prettier --write src/components/iconifyIcon
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const require = createRequire(resolve(root, "package.json"));
const { getIconData, iconToSVG } = require("@iconify/utils");

function buildData(names) {
  const data = {};
  for (const full of [...names].sort()) {
    const [prefix, name] = full.split(":");
    const set = require(`@iconify-json/${prefix}/icons.json`);
    const icon = getIconData(set, name);
    if (!icon) throw new Error(`Không tìm thấy icon ${full}`);
    // Cao 1em, rộng theo tỉ lệ — giống Iconify 1.x với data-inline="false".
    const svg = iconToSVG(icon, { height: "1em" });
    data[full] = {
      viewBox: svg.attributes.viewBox,
      width: svg.attributes.width,
      body: svg.body,
    };
  }
  return data;
}

function write(file, comment, data) {
  const source =
    `// Tóm tắt: ${comment}\n` +
    "// File sinh tự động bởi scripts/generate-iconify-icons.mjs — đừng sửa tay.\n" +
    `export default ${JSON.stringify(data, null, 2)};\n`;
  writeFileSync(resolve(root, file), source);
  console.log(`${file}: ${Object.keys(data).length} icon`);
}

const projects = JSON.parse(
  readFileSync(resolve(root, "src/shared/opensource/projects.json"), "utf8")
);
const languageIcons = new Set(
  projects.data.flatMap((repo) =>
    (repo.languages || []).map((l) => l.iconifyClass)
  )
);
const portfolio = readFileSync(resolve(root, "src/portfolio.js"), "utf8");
const siteIcons = new Set(
  [...portfolio.matchAll(/iconifyClassname:\s*"([^"]+)"/g)].map((m) => m[1])
);

write(
  "src/components/iconifyIcon/projectLanguageIcons.js",
  "Dữ liệu SVG icon ngôn ngữ/công nghệ của các repository (trang Projects).",
  buildData(languageIcons)
);
write(
  "src/components/iconifyIcon/competitiveSiteIcons.js",
  "Dữ liệu SVG icon các trang luyện tập/chứng chỉ (trang Certifications).",
  buildData(siteIcons)
);
