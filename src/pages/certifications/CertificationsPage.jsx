import React from "react";
import Certifications from "../../containers/certifications/Certifications";
import CompetitiveSites from "../../components/competitiveSites/CompetitiveSites";
import CertificationsImg from "./CertificationsImg";
import { certifications, competitiveSites } from "../../portfolio";
import "./CertificationsPage.css";
import PageTitle from "../../components/seoHeader/PageTitle";

// Tóm tắt: Trang Certifications — hồ sơ luyện tập và danh sách chứng chỉ.
function CertificationsPage({ theme }) {
  return (
    <div className="certifications-main">
      <PageTitle title="Certifications" />
      <div className="basic-certifications">
        {/* Phần đầu trang hiện ngay, không chờ hiệu ứng Fade (tránh nội dung bị ẩn lúc tải và chậm LCP). */}
        <div>
          <div className="heading-div">
            <div className="heading-img-div">
              <CertificationsImg theme={theme} />
            </div>
            <div className="heading-text-div">
              <h1 className="heading-text" style={{ color: theme.text }}>
                Certifications
              </h1>
              <p className="heading-sub-text" style={{ color: theme.text }}>
                Skill Assessments, Course Certificates, and Learning Profiles
              </p>
              <CompetitiveSites logos={competitiveSites.competitiveSites} />
            </div>
          </div>
        </div>
        {certifications.certifications.length > 0 ? (
          <Certifications theme={theme} />
        ) : null}
      </div>
    </div>
  );
}

export default CertificationsPage;
