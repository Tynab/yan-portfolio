// Tóm tắt: Kiểm tra toàn vẹn dữ liệu trong portfolio.js và projects.json — file ảnh được tham chiếu có thật,
// link ngoài dùng https, id tooltip/key React không trùng — để lỗi dữ liệu lộ ra ở CI thay vì trên site.
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import {
  certifications,
  competitiveSites,
  experience,
  skills,
  socialMediaLinks,
} from "./portfolio";
import projects from "./shared/opensource/projects.json";
import { toDomId } from "./utils/domId";

const root = process.cwd();
const exists = (relativePath) => existsSync(resolve(root, relativePath));
const isHttps = (url) => /^https:\/\/[^\s]+$/.test(url);

function expectUnique(values, label) {
  const duplicates = values.filter((value, i) => values.indexOf(value) !== i);
  expect(duplicates, label).toEqual([]);
}

describe("skills", () => {
  const softwareSkills = skills.data.flatMap(
    (section) => section.softwareSkills
  );

  it("mỗi kỹ năng có tên và ảnh trong public/skills/", () => {
    for (const skill of softwareSkills) {
      expect(skill.skillName, JSON.stringify(skill)).toBeTruthy();
      expect(exists(`public/skills/${skill.imageSrc}`), skill.imageSrc).toBe(
        true
      );
    }
  });

  it("id tooltip của các kỹ năng không trùng trên trang chủ", () => {
    expectUnique(
      softwareSkills.map((skill) => toDomId("software-skill", skill.skillName)),
      "tooltip id"
    );
  });
});

describe("certifications và competitive sites", () => {
  it("logo có trong src/assests/images và link chứng chỉ dùng https", () => {
    for (const certificate of certifications.certifications) {
      expect(
        exists(`src/assests/images/${certificate.logo_path}`),
        certificate.logo_path
      ).toBe(true);
      expect(isHttps(certificate.certificate_link), certificate.title).toBe(
        true
      );
    }
  });

  it("hồ sơ luyện tập có tên không trùng và link https", () => {
    const sites = competitiveSites.competitiveSites;
    expectUnique(
      sites.map((site) => site.siteName),
      "siteName"
    );
    for (const site of sites) {
      expect(isHttps(site.profileLink), site.siteName).toBe(true);
    }
  });
});

describe("experience", () => {
  it("logo của từng kinh nghiệm có trong src/assests/images", () => {
    for (const section of experience.sections) {
      for (const item of section.experiences) {
        expect(
          exists(`src/assests/images/${item.logo_path}`),
          item.logo_path
        ).toBe(true);
      }
    }
  });
});

describe("liên kết mạng xã hội", () => {
  it("chỉ dùng https, mailto: hoặc tel:", () => {
    for (const media of socialMediaLinks) {
      expect(
        isHttps(media.link) || /^(mailto|tel):\S+$/.test(media.link),
        media.name
      ).toBe(true);
    }
  });
});

describe("projects.json", () => {
  it("repository có id không trùng, link https và ngôn ngữ có tên", () => {
    expectUnique(
      projects.data.map((repo) => repo.id),
      "repo id"
    );
    for (const repo of projects.data) {
      expect(isHttps(repo.url), repo.name).toBe(true);
      for (const language of repo.languages || []) {
        expect(language.name, repo.name).toBeTruthy();
      }
    }
  });
});
