'use client';
import { useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import "./styles/About.css";

const About = () => {
  const data = useContext(ThreeDTemplateContext);
  const bio = data?.personal.bio || "No biography provided yet.";

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">{bio}</p>
      </div>
    </div>
  );
};

export default About;
