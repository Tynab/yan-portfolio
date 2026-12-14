import React from "react";
import "./Skills.css";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import { skills } from "../../portfolio";
import { Fade } from "react-awesome-reveal";
import DataScienceImg from "./DataScienceImg";
import FullStackImg from "./FullStackImg";
import CloudInfraImg from "./CloudInfraImg";
import DesignImg from "./DesignImg";

// Illustration của từng nhóm kỹ năng, khoá theo fileName trong portfolio.js; tên lạ thì dùng DesignImg.
const skillImages = { DataScienceImg, FullStackImg, CloudInfraImg, DesignImg };

function SkillImage({ fileName, theme }) {
  const Image = skillImages[fileName] ?? DesignImg;
  return <Image theme={theme} />;
}

// Tóm tắt: Render từng nhóm kỹ năng, icon công nghệ và mô tả năng lực.
function SkillSection({ theme }) {
  return (
    <div>
      {skills.data.map((skill) => {
        return (
          <div key={skill.title} className="skills-main-div">
            <Fade
              direction="left"
              duration={1000}
              className="skills-image-reveal"
              triggerOnce
            >
              <div className="skills-image-div">
                <SkillImage fileName={skill.fileName} theme={theme} />
              </div>
            </Fade>

            <div className="skills-text-div">
              <Fade direction="right" duration={1000} triggerOnce>
                <h3 className="skills-heading" style={{ color: theme.text }}>
                  {skill.title}
                </h3>
              </Fade>
              <Fade direction="right" duration={1000} triggerOnce>
                <SoftwareSkill logos={skill.softwareSkills} />
              </Fade>
              <Fade direction="right" duration={1000} triggerOnce>
                <div>
                  {skill.skills.map((skillSentence, i) => {
                    return (
                      <p
                        key={i}
                        className="subTitle skills-text"
                        style={{ color: theme.secondaryText }}
                      >
                        {/* Emoji chỉ để trang trí (dữ liệu không còn chứa emoji) nên ẩn khỏi screen reader. */}
                        <span aria-hidden="true">⚡ </span>
                        {skillSentence}
                      </p>
                    );
                  })}
                </div>
              </Fade>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SkillSection;
