import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";

import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ExperienceSection = () => {
  return (
    <SectionWrapper
      id="experience"
      className="flex flex-col items-center justify-center min-h-[120vh] py-20 z-10 mt-48"
    >
      <div className="w-full max-w-4xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="experience"
          title="Experience"
          desc="My professional journey."
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="flex flex-col gap-8 md:gap-12 relative">


          {EXPERIENCE.map((exp, index) => (
            <div key={exp.id} className="relative">
              <ExperienceCard experience={exp} index={index} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <Card
        className={cn(
          "bg-[#040b16] border-slate-800 w-full",
          "hover:border-slate-700 transition-colors duration-300",
          "shadow-xl rounded-xl"
        )}
      >
        <CardHeader className="pb-4 pt-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-2">
              <CardTitle className="text-2xl font-extrabold tracking-wide text-white">
                {experience.title}
              </CardTitle>
              <div className="text-lg font-bold text-slate-400">
                {experience.company}
              </div>
            </div>
            <div className="bg-slate-800/80 text-slate-300 px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap">
              {experience.startDate} - {experience.endDate}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pb-6">
          <ul className="list-disc list-outside ml-5 space-y-4 text-base text-slate-300 font-bold leading-relaxed">
            {experience.description.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3 pt-4">
            {experience.skills.map((skillName) => {
              const skill = SKILLS[skillName as SkillNames];
              if (!skill) return null;
              return (
                <div
                  key={skillName}
                  className="flex items-center gap-2 bg-[#0a1220] border border-slate-800 text-white px-3 py-1.5 rounded-full text-sm font-[800] tracking-wide shadow-sm"
                >
                  <img
                    src={skill.icon}
                    alt={skill.label}
                    className="w-4 h-4 object-contain drop-shadow-sm"
                  />
                  {skill.label}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExperienceSection;
