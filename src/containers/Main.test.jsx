// Tóm tắt: Test router chính (BrowserRouter) — Home ở "/", redirect "/home" và "/education", trang 404,
// title và canonical từng trang.
import React from "react";
import { render, screen, waitFor, cleanup } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import Main from "./Main";
import { chosenTheme } from "../theme";
import { greeting, seo } from "../portfolio";

// BrowserRouter đọc route từ window.location.pathname nên phải đổi URL trước khi render.
function renderAt(path) {
  window.history.replaceState(null, "", path);
  return render(
    <HelmetProvider>
      <Main theme={chosenTheme} />
    </HelmetProvider>
  );
}

beforeEach(() => {
  // jsdom chưa cài window.scrollTo (PageLayout cuộn lên đầu mỗi lần đổi trang).
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  // Giả lập "giảm chuyển động": nếu settings.isSplash được bật, Splash chuyển ngay sang Home thay vì chờ 5.5s
  // ⇒ các kỳ vọng dưới đây đúng với cả hai giá trị của isSplash.
  window.matchMedia = (query) => ({
    matches: query.includes("reduce"),
    media: query,
    onchange: null,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
    dispatchEvent() {
      return false;
    },
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  delete window.matchMedia;
  window.history.replaceState(null, "", "/");
});

const canonicalHref = () =>
  document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");

test('"/" hiện Home với tên ở h1 và canonical là trang chủ', async () => {
  renderAt("/");
  expect(
    await screen.findByRole("heading", { level: 1, name: greeting.title })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/");
  await waitFor(() => expect(document.title).toBe(seo.title));
  await waitFor(() => expect(canonicalHref()).toBe(seo.og.url));
});

test('"/home" (link cũ) chuyển về "/"', async () => {
  renderAt("/home");
  expect(
    await screen.findByRole("heading", { level: 1, name: greeting.title })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/");
});

test('"/education" (link cũ) chuyển sang /certifications', async () => {
  renderAt("/education");
  expect(
    await screen.findByRole("heading", { level: 1, name: "Certifications" })
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/certifications");
  await waitFor(() =>
    expect(document.title).toBe(`Certifications | ${seo.brand}`)
  );
  await waitFor(() =>
    expect(canonicalHref()).toBe(`${seo.og.url}certifications`)
  );
});

test("path không tồn tại hiện trang 404 với noindex, không có canonical", async () => {
  renderAt("/nope");
  expect(
    await screen.findByText(
      "Sorry, the page you're looking for doesn't exist or has been moved."
    )
  ).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(
    screen.getByRole("heading", { level: 1, name: "Oops! Page not found" })
  ).toBeInTheDocument();
  await waitFor(() =>
    expect(document.title).toBe(`Page Not Found | ${seo.brand}`)
  );
  await waitFor(() =>
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex"
    )
  );
  expect(canonicalHref()).toBeUndefined();
});
