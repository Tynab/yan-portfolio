// Tóm tắt: Đặt <title> và canonical riêng cho từng trang ("<Trang> | Yami An") qua react-helmet-async;
// trang 404 thì không có canonical mà gắn noindex.
import React from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { seo } from "../../portfolio.js";

// Không truyền title (trang Home) thì dùng title đầy đủ của site (seo.title);
// trang con dùng hậu tố ngắn seo.brand để title không quá dài trên tab/kết quả tìm kiếm.
function pageTitle(title) {
  return title ? `${title} | ${seo.brand}` : seo.title;
}

// Canonical = domain production (seo.og.url) + path hiện tại, bỏ query/hash.
export function canonicalUrl(pathname) {
  return new URL(pathname, seo.og.url).href;
}

// Helmet của trang mount sau SeoHeader (trong PageLayout) nên title của trang được ưu tiên.
// Canonical tĩnh trong index.html mang data-rh nên Helmet thay nó bằng canonical của trang đang mở.
function PageTitle({ title, noindex = false }) {
  const { pathname } = useLocation();
  return (
    <Helmet>
      <title>{pageTitle(title)}</title>
      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={canonicalUrl(pathname)} />
      )}
    </Helmet>
  );
}

export default PageTitle;
