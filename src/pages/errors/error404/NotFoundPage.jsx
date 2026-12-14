import React from "react";
import "../../../components/button/Button.css";
import "./Error.css";
import { Link } from "react-router-dom";
import PageTitle from "../../../components/seoHeader/PageTitle";

// Tóm tắt: Trang lỗi 404 giữ layout theme và CTA quay về Home.
// Tên NotFoundPage (không phải Error) để không che khuất class Error có sẵn của JavaScript.
function NotFoundPage() {
  return (
    <div className="error-main">
      <PageTitle title="Page Not Found" noindex />
      <div className="error-class">
        {/* Phần đầu trang hiện ngay, không chờ hiệu ứng Fade (tránh nội dung bị ẩn lúc tải và chậm LCP). */}
        <div>
          <h1>Oops! Page not found</h1>
          <p className="error-404">404</p>
          <p>
            Sorry, the page you&apos;re looking for doesn&apos;t exist or has
            been moved.
          </p>
          <Link
            className="main-button"
            to="/"
            style={{ display: "inline-flex" }}
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
