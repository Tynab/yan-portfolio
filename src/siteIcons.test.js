// Tóm tắt: Kiểm tra bộ icon site — mọi icon mà index.html và manifest.json tham chiếu đều có trong public/icons/,
// và public/icons/ không còn file thừa không ai tham chiếu (bộ icon do scripts/generate-icons.py sinh).
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const read = (file) => readFileSync(resolve(root, file), "utf-8");

const html = read("index.html");
const manifest = JSON.parse(read("public/manifest.json"));
const referenced = new Set([
  ...[...html.matchAll(/"\/icons\/([^"]+)"/g)].map((m) => m[1]),
  ...manifest.icons.map((icon) => icon.src.replace("/icons/", "")),
]);

test("mọi icon được tham chiếu đều có file trong public/icons/", () => {
  for (const name of referenced) {
    expect(existsSync(resolve(root, "public/icons", name)), name).toBe(true);
  }
});

test("public/icons/ không có file thừa", () => {
  const unused = readdirSync(resolve(root, "public/icons")).filter(
    (name) => !referenced.has(name)
  );
  expect(unused).toEqual([]);
});

test("manifest có icon 192px và 512px, start_url và scope là gốc site", () => {
  const sizes = manifest.icons.map((icon) => icon.sizes);
  expect(sizes).toEqual(expect.arrayContaining(["192x192", "512x512"]));
  expect(manifest.start_url).toBe("/");
  expect(manifest.scope).toBe("/");
});
