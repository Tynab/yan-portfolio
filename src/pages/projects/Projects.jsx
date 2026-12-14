import React from "react";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import Button from "../../components/button/Button";
import { greeting, projectsHeader } from "../../portfolio.js";
import ProjectsData from "../../shared/opensource/projects.json";
import "./Projects.css";
import ProjectsImg from "./ProjectsImg";
import PageTitle from "../../components/seoHeader/PageTitle";

// Tóm tắt: Trang Projects render danh sách repository nổi bật từ snapshot JSON nội bộ.
function Projects({ theme }) {
  return (
    <div className="projects-main">
      <PageTitle title={projectsHeader.title} />
      <div className="basic-projects">
        {/* Phần đầu trang hiện ngay, không chờ hiệu ứng Fade (tránh nội dung bị ẩn lúc tải và chậm LCP). */}
        <div>
          <div className="projects-heading-div">
            <div className="projects-heading-img-div">
              <ProjectsImg theme={theme} />
            </div>
            <div className="projects-heading-text-div">
              <h1
                className="projects-heading-text"
                style={{ color: theme.text }}
              >
                {projectsHeader.title}
              </h1>
              <p
                className="projects-header-detail-text subTitle"
                style={{ color: theme.secondaryText }}
              >
                {projectsHeader["description"]}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="repo-cards-div-main">
        {ProjectsData.data.map((repo) => {
          return <GithubRepoCard key={repo.id} repo={repo} theme={theme} />;
        })}
      </div>
      <Button
        text={"More Projects on GitHub"}
        className="project-button"
        href={greeting.github_repo}
        newTab={true}
      />
    </div>
  );
}

export default Projects;
