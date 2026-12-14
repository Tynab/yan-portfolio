import React, { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PageLayout from "../components/pageLayout/PageLayout";
import { settings } from "../portfolio.js";
import { hasShownSplash } from "./splashState";

// Mỗi trang là một chunk riêng: vào Home không phải tải SVG/ảnh của các trang khác.
const Home = lazy(() => import("../pages/home/HomeComponent"));
const Splash = lazy(() => import("../pages/splash/Splash"));
const Certifications = lazy(
  () => import("../pages/certifications/CertificationsPage")
);
const Experience = lazy(() => import("../pages/experience/Experience"));
const Contact = lazy(() => import("../pages/contact/ContactComponent"));
const Projects = lazy(() => import("../pages/projects/Projects"));
const NotFoundPage = lazy(
  () => import("../pages/errors/error404/NotFoundPage")
);

// Khi bật splash, lần đầu vào "/" chuyển sang /splash; Splash xong thì quay lại "/" và hiện Home.
function HomeEntry({ theme }) {
  if (settings.isSplash && !hasShownSplash()) {
    return <Navigate to="/splash" replace />;
  }
  return <Home theme={theme} />;
}

// Tóm tắt: Router chính (react-router v7, BrowserRouter — URL thật như /projects để từng trang được index).
// Layout route giữ Header/TopButton cố định, các trang render qua <Outlet/>. Cloudflare Pages trả index.html
// cho mọi path không có file (không có 404.html), nên mở thẳng /projects vẫn chạy.
export default function Main({ theme }) {
  return (
    <BrowserRouter>
      {/* Splash nằm ngoài layout route nên cần Suspense riêng khi được bật. */}
      <Suspense fallback={null}>
        <Routes>
          {settings.isSplash && (
            <Route path="/splash" element={<Splash theme={theme} />} />
          )}
          <Route element={<PageLayout />}>
            <Route path="/" element={<HomeEntry theme={theme} />} />
            {/* Home nằm ở "/" (một URL canonical); giữ /home cũ bằng redirect. */}
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/experience" element={<Experience theme={theme} />} />
            <Route
              path="/certifications"
              element={<Certifications theme={theme} />}
            />
            {/* Giữ link cũ (bookmark, kết quả tìm kiếm) từ trước khi đổi tên route. */}
            <Route
              path="/education"
              element={<Navigate to="/certifications" replace />}
            />
            <Route path="/contact" element={<Contact theme={theme} />} />
            <Route path="/projects" element={<Projects theme={theme} />} />
            {/* Catch-all: mọi path không khớp route nào ở trên đều rơi vào trang 404. */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
