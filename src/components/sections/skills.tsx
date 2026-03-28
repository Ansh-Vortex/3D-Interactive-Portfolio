import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SkillsSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: "#skills",
      start: "top top+=70",
      end: "bottom center",
      pin: headerRef.current,
      pinSpacing: false,
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section id="skills" className="w-full h-screen md:h-[200dvh] pointer-events-none relative mt-48">
      <div ref={headerRef} className="pt-4">
        <h2 className="text-4xl text-center md:text-7xl font-bold text-foreground">
          Tech Stack
        </h2>
        <p className="mx-auto line-clamp-4 max-w-3xl font-normal text-base text-center text-muted-foreground">
          (hint: press a key)
        </p>
      </div>
    </section>
  );
};

export default SkillsSection;
