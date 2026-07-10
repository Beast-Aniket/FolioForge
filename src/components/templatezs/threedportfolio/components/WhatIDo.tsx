'use client';
import { useEffect, useRef, useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const data = useContext(ThreeDTemplateContext);
  const skills = data?.skills || [];

  const half = Math.ceil(skills.length / 2);
  const developSkills = skills.slice(0, half);
  const designSkills = skills.slice(half);

  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    // Snapshot refs to avoid stale ref in cleanup
    const containers = containerRef.current.slice();
    if (ScrollTrigger.isTouch) {
      containers.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containers.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>DEVELOP</h3>
              <h4>Description</h4>
              <p>
                I construct clean, high-performance web applications using modern programming tools and frontend frameworks.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {developSkills.length > 0 ? (
                  developSkills.map((skill, index) => (
                    <div className="what-tags" key={index}>{skill}</div>
                  ))
                ) : (
                  <>
                    <div className="what-tags">JavaScript</div>
                    <div className="what-tags">React</div>
                    <div className="what-tags">Next.js</div>
                  </>
                )}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>DESIGN</h3>
              <h4>Description</h4>
              <p>
                I design beautiful, aesthetic user interfaces and layouts with careful attention to typography, colors, and spatial harmony.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {designSkills.length > 0 ? (
                  designSkills.map((skill, index) => (
                    <div className="what-tags" key={index}>{skill}</div>
                  ))
                ) : (
                  <>
                    <div className="what-tags">UI Design</div>
                    <div className="what-tags">Blender</div>
                    <div className="what-tags">Figma</div>
                  </>
                )}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
