// Tóm tắt: Chốt domain production là apex yamiannephilim.com — SEO tĩnh trong index.html, seo.og.url
// (nguồn JSON-LD Person.url) và template ảnh chia sẻ phải cùng một domain, không còn portfolio.*.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { seo } from "./portfolio";

const APEX = "https://yamiannephilim.com/";
const OLD_HOST = "portfolio.yamiannephilim.com";

function read(relativePath) {
  return readFileSync(resolve(process.cwd(), relativePath), "utf-8");
}

describe("SEO production domain", () => {
  it("uses the apex in seo.og.url", () => {
    expect(seo.og.url).toBe(APEX);
  });

  it("uses the apex for canonical and Open Graph URLs in index.html", () => {
    const html = read("index.html");

    // data-rh: Helmet (PageTitle) thay canonical này bằng canonical của trang đang mở.
    expect(html).toContain(
      `<link rel="canonical" href="${APEX}" data-rh="true" />`
    );
    expect(html).toContain(`<meta property="og:url" content="${APEX}" />`);
    expect(html).toContain(
      `<meta property="og:image" content="${APEX}og-image.png" />`
    );
    expect(html).not.toContain(OLD_HOST);
  });

  it("prints the apex domain on the share-card template", () => {
    const template = read("assets-src/og-image.html");

    expect(template).toContain("yamiannephilim.com");
    expect(template).not.toContain(OLD_HOST);
  });

  it("does not reference the retired portfolio subdomain in production sources", () => {
    for (const file of [
      "src/portfolio.js",
      "public/manifest.json",
      "public/robots.txt",
      "public/sitemap.xml",
    ]) {
      expect(read(file)).not.toContain(OLD_HOST);
    }
  });

  it("lists the public routes on the apex in sitemap.xml, linked from robots.txt", () => {
    const sitemap = read("public/sitemap.xml");
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual(
      ["", "certifications", "experience", "projects", "contact"].map(
        (path) => `${APEX}${path}`
      )
    );
    expect(read("public/robots.txt")).toContain(`Sitemap: ${APEX}sitemap.xml`);
  });

  // Chủ site đã bỏ quảng cáo: không nạp AdSense/gtag và không còn ads.txt.
  it("loads no ad or tracking scripts", () => {
    const html = read("index.html");

    for (const marker of [
      "googlesyndication",
      "adsbygoogle",
      "googletagmanager",
      "gtag(",
    ]) {
      expect(html).not.toContain(marker);
    }
    expect(existsSync(resolve(process.cwd(), "public/ads.txt"))).toBe(false);
  });
});
