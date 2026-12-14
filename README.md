# YAN Portfolio

YAN Portfolio là trang portfolio cá nhân của **Nguyễn Đặng Trường An (Yami An)**, xây bằng React 18 + Vite. Toàn bộ nội dung tập trung trong `src/portfolio.js` và snapshot danh sách project `src/shared/opensource/projects.json`; component chỉ nhận dữ liệu qua props và render lại — muốn đổi nội dung thì sửa data, không sửa component.

- Portfolio trực tuyến: https://yamiannephilim.com/
- Hồ sơ/CV: [Google Drive](https://drive.google.com/file/d/1JWoXHF78fXxbPtxaJqgELhQ28aLLwsBx/view?usp=sharing)
- Liên hệ: [GitHub](https://github.com/Tynab) · [LinkedIn](https://www.linkedin.com/in/yamiannephilim/) · [Facebook](https://www.facebook.com/yami.an.nephilim/) · [X/Twitter](https://twitter.com/yamiannephilim) · [Gmail](mailto:yamiannephilim@gmail.com)

## Stack kỹ thuật

- **React 18** + `react-dom` 18 (`createRoot`), **react-router-dom 7** với `BrowserRouter` (URL thật như `/projects`, link cũ dạng `/#/...` tự chuyển sang path tương ứng).
- **Vite 7** (`@vitejs/plugin-react`) làm build tool/dev server, thay cho Create React App. File có JSX dùng đuôi `.jsx`, file dữ liệu/tiện ích giữ `.js`.
- Theme bằng CSS variable, không dùng thư viện CSS-in-JS: `applyTheme()` trong `src/theme.js` gắn màu của `chosenTheme` thành `--color-body`, `--color-text`, `--color-secondary-text`, `--color-highlight`, `--color-header` lên `<html>`; style nền toàn cục (box-sizing, màu nền/chữ) nằm trong `src/base.css`. Accordion trang Experience dùng `<details>`/`<summary>` gốc.
- `react-awesome-reveal` + `@emotion/react` cho animation cuộn trang.
- Tooltip tự viết trong `src/components/tooltip` (portal ra `<body>`, hiện khi hover hoặc focus bàn phím, đóng bằng Escape, gắn `role="tooltip"` + `aria-describedby`); không dùng thư viện UI.
- Icon mạng xã hội và nút lên đầu trang là SVG inline trong `src/components/icons` (path giữ nguyên từ Font Awesome Free 6.4.2, icon theo giấy phép CC BY 4.0), không nạp font icon từ CDN. Icon Iconify (ngôn ngữ của repo, trang luyện tập/chứng chỉ) là dữ liệu SVG sinh sẵn bởi `scripts/generate-iconify-icons.mjs`, vẽ bằng `IconifyIcon` — không còn script Iconify từ CDN.
- `react-helmet-async` (`HelmetProvider`): `SeoHeader` đặt `<title>` mặc định và JSON-LD Person; mỗi trang đặt `<title>` riêng qua `src/components/seoHeader/PageTitle.jsx`.
- `Vitest` 5 + `@testing-library/react` + `jsdom` cho test; ESLint 9 flat config (`eslint.config.mjs`), Prettier 3 (`.prettierrc.json`, kiểm tra trong CI). Playwright + `@axe-core/playwright` cho test end-to-end và accessibility trong `e2e/` (job CI riêng `E2E & a11y (Playwright)`). Node theo `engines`: `^22.13.0 || >=24.0.0`.

Toàn bộ component đã chuyển thành **function component** (không còn class component).

## Kiến trúc source

```text
index.html                     # Entry HTML của Vite (nằm ở repo root, không phải public/)
vite.config.js                 # Cấu hình Vite: base "/", outDir "build", Vitest
eslint.config.mjs              # ESLint 9 flat config
playwright.config.mjs          # Playwright: chạy e2e/ trên vite preview của build/
e2e/site.spec.js               # Test end-to-end + quét axe cho từng route
src/
  index.jsx                     # Entry point: applyTheme(chosenTheme), HelmetProvider, createRoot(...).render
  App.jsx                       # Root app: truyền chosenTheme xuống Main
  base.css                     # Style nền toàn cục (box-sizing, màu nền/chữ theo CSS variable --color-*)
  portfolio.js                 # Nguồn dữ liệu nội dung chính của portfolio
  theme.js                     # 14 bảng theme màu, chosenTheme, applyTheme() gắn CSS variable
  containers/Main.jsx           # BrowserRouter + layout route, các trang nạp lazy (React.lazy) theo route
  utils/legacyHashRoute.js     # Đổi link hash cũ (/#/projects) sang path trước khi render
  components/                  # Header, card, social, pageLayout... (đều là function component)
  components/pageLayout/       # Layout route: Header + <main> (Suspense + <Outlet/>) + TopButton, mount một lần
  components/tooltip/          # Tooltip accessible tự viết (portal, hover/focus, Escape)
  components/icons/            # Icon SVG inline (SvgIcon, brandIcons, solidIcons)
  components/seoHeader/        # SeoHeader (title mặc định + JSON-LD) và PageTitle (title + canonical từng trang)
  components/iconifyIcon/      # IconifyIcon + dữ liệu SVG sinh sẵn cho icon Iconify
  containers/                  # Section tái sử dụng (greeting, skills, certifications, experience accordion)
  pages/                       # Màn hình route-level (home, certifications, experience, projects, contact, splash, errors)
  shared/opensource/projects.json # Snapshot các repository hiển thị ở trang Projects
  assests/                     # images, fonts (WOFF2) — tên cố ý sai chính tả, không đổi thành "assets"
public/skills/                 # Icon kỹ năng WebP
public/icons/                  # Favicon, apple-touch, android/manifest, ms-tile
assets-src/README.md           # Quy ước và cách sinh lại asset nhị phân
scripts/
  verify-lfs-assets.js         # Chặn build nếu asset là con trỏ Git LFS (checkout hỏng)
  generate-icons.py            # Sinh toàn bộ icon site từ ảnh cá nhân (Pillow)
  generate-iconify-icons.mjs   # Sinh dữ liệu SVG cho icon Iconify (package @iconify-json cài tạm)
.github/workflows/             # ci.yml — lint, format, test, build trên Node 22 (+ test/build Node 24), không deploy
.github/dependabot.yml         # Cập nhật dependency npm/Actions hằng tháng
docs/DEPLOY.md                 # Runbook Cloudflare Pages + cutover/rollback
docs/legacy/                   # Runbook Docker/Worker cũ (chỉ tham khảo)
src/seo.test.js                # Chốt canonical/OG/JSON-LD/sitemap dùng apex
public/sitemap.xml             # Danh sách trang công khai cho công cụ tìm kiếm
public/favicon.ico             # Bản favicon gốc cho Pages (không còn nginx alias)
```

Các file source tự viết mở đầu bằng comment tóm tắt tiếng Việt (`// Tóm tắt:` hoặc khối `/* ... */`); CSS tự viết cũng có header mô tả vai trò stylesheet.

## Luồng chạy chính

1. `src/index.jsx` gọi `applyTheme(chosenTheme)` trước khi render (lần paint đầu đã đúng màu, không nháy), nạp `base.css` + `index.css`, rồi `createRoot(...).render(...)` trong `HelmetProvider`.
2. `App` truyền `chosenTheme` xuống `Main`.
3. `Main` (`containers/Main.jsx`) dùng `BrowserRouter` + `Routes` (react-router-dom 7); Home nằm ở `"/"` (`/home` cũ chuyển về `"/"`; nếu bật `settings.isSplash`, lần đầu vào `"/"` sẽ qua `/splash`); còn lại là route cho Certifications (`/education` cũ tự chuyển hướng sang `/certifications`), Experience, Projects, Contact và `NotFoundPage` bắt mọi path không khớp. Mỗi trang là một chunk riêng (`React.lazy`). Cloudflare Pages trả `index.html` cho mọi path không có file (không có `404.html`), nên mở thẳng `/projects` vẫn chạy.
4. Mọi trang (trừ Splash) nằm dưới layout route `PageLayout` (Header + `<main>` + `TopButton`), nên Header không remount khi chuyển trang; khi người dùng chuyển trang, focus được đưa về `<main>`. Menu Header gồm Home, Certifications, Experience, Projects, Contact.
5. `SeoHeader` (trong PageLayout) đặt `<title>` mặc định và JSON-LD Person; mỗi trang dùng `PageTitle` để đặt canonical theo path và `<title>` dạng `"<Trang> | Yami An"` (`seo.brand`); Home giữ title mặc định `seo.title` ("Nguyen Dang Truong An (Yami An) – Technical Leader"). Description/Open Graph để tĩnh trong `index.html` cho crawler không chạy JS; canonical tĩnh trong đó mang `data-rh` để Helmet thay bằng canonical của trang đang mở, trang 404 gắn `noindex`.

## Cấu hình nội dung

- Thông tin cá nhân, social links, SEO, kỹ năng, chứng chỉ, kinh nghiệm, project header và contact nằm trong `src/portfolio.js`.
- Danh sách project trên trang Projects lấy từ `src/shared/opensource/projects.json` (trang Open Source của template gốc đã gỡ, thư mục này chỉ còn file đó).
- Icon mạng xã hội: khóa `fontAwesomeIcon` trong `socialMediaLinks` được ánh xạ sang component SVG trong `SocialMedia.jsx`; thêm mạng mới thì thêm path vào `components/icons/brandIcons.jsx` và khai báo trong Map đó.
- Ảnh trang Contact lấy từ `contactSection.profile_image_url` (avatar GitHub).
- Theme hiện tại là `blueTheme` trong số 14 palette khai báo ở `src/theme.js`; đổi `chosenTheme` để reskin toàn bộ site.
- `settings.isSplash = false`: `/` hiện thẳng Home. Đặt `true` để lần đầu vào `/` hiện màn splash.

## Skill icon (`SoftwareSkill.jsx`)

Mỗi skill trong `portfolio.js` hiển thị bằng `imageSrc` → ảnh `public/skills/*.webp` (cao 96px, hiển thị cao 48px cho màn hình retina), nạp theo đường dẫn `${import.meta.env.BASE_URL}skills/<tên-file>?v=${skillAssetVersion}`.

Cloudflare Pages/CDN có thể giữ `/skills/` trong cache theo deployment, nên **mỗi khi thêm/đổi ảnh skill phải bump hằng số `skillAssetVersion`** trong `SoftwareSkill.jsx` để bust cache. Cách chuyển ảnh gốc sang WebP 96px: `assets-src/README.md`.

## Icon site (`public/icons/`)

- Favicon, apple-touch-icon, icon Android/manifest và ms-tile được sinh từ **ảnh cá nhân của chủ site** bằng `python3 scripts/generate-icons.py <ảnh>` (cần Pillow; tham số `--focus`, `--zoom`, `--out`, `--only` xem docstring của script). Script ghi đúng tên file mà `index.html`/`public/manifest.json` tham chiếu và bỏ metadata EXIF/GPS.
- Bộ icon hiện tại sinh từ ảnh chân dung của chủ portfolio (`--focus 0.47,0.33 --zoom 2.2`, vùng cắt tập trung vào khuôn mặt); ảnh gốc không commit vào repo.
- Ảnh preview khi chia sẻ link (`og:image`) là `public/og-image.png` (1200×630), chụp từ template `assets-src/og-image.html` (cách chụp lại: `assets-src/README.md`).

## Lệnh phát triển

```bash
npm install
npm run dev            # Vite dev server, mặc định cổng 3000
npm run lint           # ESLint trên src, file cấu hình và scripts
npm run format:check   # Kiểm tra Prettier (CI chạy bước này); npm run format để sửa
npm test               # vitest run — chạy test một lần
npm run test:watch     # vitest ở chế độ watch
npm run test:e2e       # Playwright + axe trên bản build (cần npm run build và npx playwright install chromium)
npm run build          # vite build -> thư mục build/
npm run preview        # Preview bản build production cục bộ
```

Test hiện có (chưa phải coverage đầy đủ):

- `src/App.test.jsx` — smoke test render App và `applyTheme` gắn đúng CSS variable.
- `src/theme.test.js` — giá trị mặc định của CSS variable trong `src/base.css` khớp `chosenTheme` (tránh nháy màu khi tải trang).
- `src/containers/Main.test.jsx` — router: Home ở `/`, `/home` → `/`, `/education` → `/certifications`, trang 404 (`noindex`), `<title>` và canonical từng trang.
- `src/utils/legacyHashRoute.test.js` — link hash cũ (`/#/projects`) chuyển sang path.
- `src/components/iconifyIcon/IconifyIcon.test.jsx` — vẽ SVG, id không trùng, mọi icon trong dữ liệu đều có SVG.
- `src/portfolio.test.js` — toàn vẹn dữ liệu: file ảnh có thật, link https, id không trùng.
- `src/components/header/Header.test.jsx` — Escape đóng menu và trả focus, chỉ một link `aria-current`, có mục Contact, đổi route thì đóng menu.
- `src/components/tooltip/Tooltip.test.jsx` — ARIA của tooltip (`toDomId`), hiện khi focus/hover, ẩn bằng Escape, giữ mở khi rê chuột sang bong bóng.
- `src/seo.test.js` — canonical/`og:url`/`og:image`, `seo.og.url` và `sitemap.xml` cùng trỏ apex; template OG không còn domain `portfolio.`.

Không còn `npm start` / `react-scripts` — dự án đã rời Create React App, dùng Vite làm build tool.

## Asset nhị phân

Repo **không còn dùng Git LFS**: hạn mức LFS của tài khoản đã hết và mọi file nhị phân đều nhỏ (icon kỹ năng WebP, icon site, ảnh logo, font web), nên tất cả lưu dạng blob Git thường; `.gitattributes` chỉ đánh dấu chúng là `binary`. Clone bình thường, không cần `git lfs pull`, và đừng thêm lại rule `filter=lfs`.

`scripts/verify-lfs-assets.js` vẫn được giữ làm chốt chặn checkout hỏng/cũ: CI và build command của Cloudflare Pages chạy nó và **fail** nếu asset nào trong `public/` hoặc `src/assests/` là con trỏ LFS.

## CI và deploy (Cloudflare Pages)

- GitHub Actions (`.github/workflows/ci.yml`) — mỗi push (`main`/`develop`) và pull request: `npm ci`, verify asset, lint, kiểm tra format, test, build trên Node 22; job thứ hai test + build trên Node 24. Action ghim theo commit SHA. Không dùng secret, không deploy.
- Deploy production do **Cloudflare Pages Git integration** thực hiện khi merge vào `main`: build command `node scripts/verify-lfs-assets.js && npm run build`, output `build/`. Không còn Docker, nginx, Cloudflare Tunnel, self-hosted runner hay Worker.
- Branch protection trên `main` phải yêu cầu check CI `Lint, test & build`; đây là hàng rào thay cho biến `DEPLOY_ENABLED` cũ.
- Site thật chạy trực tiếp tại `https://yamiannephilim.com/`; mọi URL Open Graph/JSON-LD/canonical phải dùng apex. Không còn subdomain `portfolio.`.
- Chi tiết cutover, redirect `www`/wedding-card, rollback và dọn hạ tầng cũ: [docs/DEPLOY.md](docs/DEPLOY.md). Runbook Docker cũ: [docs/legacy/DEPLOY-docker.md](docs/legacy/DEPLOY-docker.md).

## Redirect alias

Sau cutover, Cloudflare Single Redirects xử lý:

- `wedding-card.yamiannephilim.com/*` → `https://tynab.github.io/Yami-Buzzy` (**302**, không giữ query).
- `www.yamiannephilim.com/*` → `https://yamiannephilim.com` + path (**302**, giữ query).

Đường dẫn cũ `www.yamiannephilim.com/wedding-card` không còn là ngoại lệ; nó đi theo catch-all `www` về apex. `portfolio.yamiannephilim.com` bị gỡ hoàn toàn — không DNS, không route, không redirect.

## Ghi chú bảo trì

- `base: "/"` + `build.outDir: "build"` trong `vite.config.js` là phần thực sự điều khiển đường dẫn asset và thư mục output (Vite không đọc field `homepage` của CRA). `base` phải là đường dẫn tuyệt đối khi dùng BrowserRouter, nếu không URL lồng nhau (vd. `/a/b`) sẽ tải `/a/assets/…` và trắng trang. `package.json` vẫn còn `"homepage": "/"` như một field thừa từ thời CRA, giữ khớp với `base`.
- Hạn chế tối đa `overrides` trong `package.json`: các bản ghim cứng (vd. `js-yaml@4.2.0`, `postcss@8.5.15`) từng chặn chính các bản vá bảo mật mới hơn. Khi cần vá dependency gián tiếp, ưu tiên `npm update <pkg>`; nếu buộc phải dùng `overrides` thì ghi dạng range (`^x.y.z`) thay vì phiên bản cứng, chỉ áp cho package cha cần nó, và chạy `npm audit` sau mỗi lần cập nhật lockfile. Hiện không còn override nào (override `flat-cache` → `rimraf` cũ đã gỡ khi nâng ESLint 9).
- `package.json` được sắp xếp bằng `sort-package-json` (qua lint-staged) thay cho `prettier-package-json`, vì `prettier-package-json@2.8.0` (bản mới nhất) phụ thuộc `glob@7` dùng API callback, không thể nâng lên glob đã vá.
- `src/serviceWorker.js` (từ thời CRA, luôn ở trạng thái unregister) đã bị xóa hẳn khi migrate sang Vite — không thêm lại service worker vì sẽ phá vỡ chiến lược no-cache/deploy hiện tại.
