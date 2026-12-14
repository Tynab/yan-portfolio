import React from "react";
import ExperienceAccordion from "../../containers/experienceAccordion/ExperienceAccordion";
import "./Experience.css";
import { experience } from "../../portfolio.js";
import ExperienceImg from "./ExperienceImg";
import PageTitle from "../../components/seoHeader/PageTitle";

// Tóm tắt: Trang Experience hiển thị phần giới thiệu và accordion kinh nghiệm làm việc.
function Experience({ theme }) {
  return (
    <div className="experience-main">
      <PageTitle title={experience.title} />
      <div className="basic-experience">
        {/* Phần đầu trang hiện ngay, không chờ hiệu ứng Fade (tránh nội dung bị ẩn lúc tải và chậm LCP). */}
        <div>
          <div className="experience-heading-div">
            <div className="experience-heading-img-div">
              <ExperienceImg theme={theme} />
            </div>
            <div className="experience-heading-text-div">
              <h1
                className="experience-heading-text"
                style={{ color: theme.text }}
              >
                {experience.title}
              </h1>
              <p
                className="experience-heading-sub-text"
                style={{ color: theme.text }}
              >
                {experience["subtitle"]}
              </p>
              <p
                className="experience-header-detail-text subTitle"
                style={{ color: theme.secondaryText }}
              >
                {experience["description"]}
              </p>
            </div>
          </div>
        </div>
      </div>
      <ExperienceAccordion sections={experience["sections"]} theme={theme} />
    </div>
  );
}

export default Experience;
