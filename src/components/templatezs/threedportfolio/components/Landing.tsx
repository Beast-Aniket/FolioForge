'use client';
import { PropsWithChildren, useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const data = useContext(ThreeDTemplateContext);
  const name = data?.personal.name || "Alex Mercer";
  const title = data?.personal.title || "Full Stack Developer";

  const nameParts = name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I&apos;m</h2>
            <h1>
              {firstName}
              {lastName && (
                <>
                  <br />
                  <span>{lastName}</span>
                </>
              )}
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{title}</div>
              <div className="landing-h2-2">Designer & Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">{title}</div>
              <div className="landing-h2-info-1">Designer & Developer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
