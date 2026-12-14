// Tóm tắt: Test IconifyIcon — vẽ SVG từ dữ liệu sinh sẵn, id trong SVG không trùng giữa các lần render,
// và mọi icon mà dữ liệu portfolio tham chiếu đều có trong dữ liệu sinh sẵn.
import React from "react";
import { render } from "@testing-library/react";
import IconifyIcon from "./IconifyIcon";
import languageIcons from "./projectLanguageIcons";
import siteIcons from "./competitiveSiteIcons";
import projects from "../../shared/opensource/projects.json";
import { competitiveSites } from "../../portfolio";

test("vẽ svg cao 1em với viewBox của icon", () => {
  const { container } = render(
    <IconifyIcon icon="simple-icons:kaggle" data={siteIcons} />
  );
  const svg = container.querySelector("svg.iconify");
  expect(svg).toHaveAttribute("height", "1em");
  expect(svg).toHaveAttribute(
    "viewBox",
    siteIcons["simple-icons:kaggle"].viewBox
  );
  expect(svg).toHaveAttribute("aria-hidden", "true");
});

test("icon không có trong dữ liệu thì không vẽ gì", () => {
  const { container } = render(<IconifyIcon icon="x:none" data={siteIcons} />);
  expect(container).toBeEmptyDOMElement();
});

test("hai icon cùng loại có id gradient khác nhau và tham chiếu đúng id của mình", () => {
  const { container } = render(
    <>
      <IconifyIcon icon="logos:python" data={languageIcons} />
      <IconifyIcon icon="logos:python" data={languageIcons} />
    </>
  );
  const ids = [...container.querySelectorAll("[id]")].map((el) => el.id);
  expect(ids.length).toBeGreaterThan(0);
  expect(new Set(ids).size).toBe(ids.length);
  for (const svg of container.querySelectorAll("svg")) {
    const own = new Set([...svg.querySelectorAll("[id]")].map((el) => el.id));
    for (const [, ref] of svg.innerHTML.matchAll(/url\(#([^)]+)\)/g)) {
      expect(own.has(ref)).toBe(true);
    }
  }
});

test("mọi icon trong projects.json và competitiveSites đều có dữ liệu SVG", () => {
  for (const repo of projects.data) {
    for (const language of repo.languages || []) {
      expect(languageIcons, language.iconifyClass).toHaveProperty([
        language.iconifyClass,
      ]);
    }
  }
  for (const site of competitiveSites.competitiveSites) {
    expect(siteIcons, site.iconifyClassname).toHaveProperty([
      site.iconifyClassname,
    ]);
  }
});
