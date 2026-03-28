import { PropsWithChildren, useEffect, useState } from "react";
import About from "./About";
import ElasticCursor from "./ui/ElasticCursor";
import Landing from "./Landing";
import Navbar from "./Navbar";

import WhatIDo from "./WhatIDo";
import setSplitText from "./utils/splitText";

// Ported from 3D Portfolio
import SkillsSection from "./sections/skills";
import ExperienceSection from "./sections/experience";
import ProjectsSection from "./sections/projects";
import Contact from "./sections/contact";
import AnimatedBackground from "./animated-background";
import Footer from "./footer/footer";

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isDesktopView]);

  return (
    <div className="container-main">
      <ElasticCursor />
      <Navbar />

      <AnimatedBackground />
      {isDesktopView && children}
      <div id="smooth-wrapper" className="relative z-10 canvas-overlay-mode">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <WhatIDo />

            {/* Ported from 3D Portfolio */}
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <Contact />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;

