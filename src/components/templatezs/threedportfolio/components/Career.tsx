'use client';
import { useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import "./styles/Career.css";

const Career = () => {
  const data = useContext(ThreeDTemplateContext);
  const experience = data?.experience || [];

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experience.length > 0 ? (
            experience.map((exp, index) => (
              <div className="career-info-box" key={index}>
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{exp.role}</h4>
                    <h5>{exp.company}</h5>
                  </div>
                  <h3>{exp.duration}</h3>
                </div>
                <p>{exp.description}</p>
              </div>
            ))
          ) : (
            <div className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>Developer / Architect</h4>
                  <h5>Create, Innovate</h5>
                </div>
                <h3>Ongoing</h3>
              </div>
              <p>Setup your experience timeline in the profile editor to display it here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Career;
