'use client';
import { useEffect, useContext } from "react";
import { ThreeDTemplateContext } from "./ThreeDTemplateContext";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import "./styles/Navbar.css";
import { useIsPreview } from "../context/PreviewContext";
import Link from "next/link";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother | null = null;

const Navbar = () => {
  const data = useContext(ThreeDTemplateContext);
  const personal = data?.personal;
  const name = personal?.name || "Portfolio";
  const email = personal?.email;
  const isPreview = useIsPreview();

  useEffect(() => {
    if (isPreview) {
      // In preview mode: just bind simple scroll anchors, skip smoother
      const links = document.querySelectorAll(".header ul a");
      links.forEach((elem) => {
        const element = elem as HTMLAnchorElement;
        element.addEventListener("click", (e) => {
          e.preventDefault();
          const target = e.currentTarget as HTMLAnchorElement;
          const section = target.getAttribute("data-href");
          if (section) {
            const el = document.querySelector(section);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        });
      });
      return;
    }

    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother?.scrollTop(0);
    smoother?.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const elem = e.currentTarget as HTMLAnchorElement;
          const section = elem.getAttribute("data-href");
          if (section && smoother) {
            smoother.scrollTo(section, true, "top top");
          }
        }
      });
    });
    const handleResize = () => {
      ScrollSmoother.refresh(true);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isPreview]);

  return (
    <>
      <div className="header">
        <Link href="/#" className="navbar-title" data-cursor="disable">
          {name}
        </Link>
        {email && (
          <a
            href={`mailto:${email}`}
            className="navbar-connect"
            data-cursor="disable"
          >
            {email}
          </a>
        )}
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
