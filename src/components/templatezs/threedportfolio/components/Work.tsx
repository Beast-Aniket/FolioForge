'use client';
import { useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  const data = useContext(ThreeDTemplateContext);
  const projects = data?.projects || [];

  useGSAP(() => {
    if (projects.length === 0) return;
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (box.length === 0) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`, // Use actual scroll width
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    // Clean up (optional, good practice)
    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, [projects]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.length > 0 ? (
            projects.map((proj, index) => (
              <div className="work-box" key={index}>
                <div className="work-info">
                  <div className="work-title">
                    <h3>0{index + 1}</h3>
                    <div>
                      <h4>{proj.title}</h4>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noreferrer" className="underline text-indigo-400 text-xs mt-1 block">
                          View Project →
                        </a>
                      )}
                    </div>
                  </div>
                  <h4>Details & Tech</h4>
                  <p className="text-sm line-clamp-3 text-slate-300">{proj.description}</p>
                  {proj.tech && proj.tech.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {proj.tech.map((t, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">#{t}</span>
                      ))}
                    </div>
                  )}
                </div>
                <WorkImage image="/images/placeholder.webp" alt={proj.title} />
              </div>
            ))
          ) : (
            <div className="work-box">
              <div className="work-info">
                <div className="work-title">
                  <h3>01</h3>
                  <div>
                    <h4>Dynamic Project Title</h4>
                  </div>
                </div>
                <h4>Details & Tech</h4>
                <p className="text-sm text-slate-300">Set up your projects in the profile editor to display them here.</p>
              </div>
              <WorkImage image="/images/placeholder.webp" alt="placeholder" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;
