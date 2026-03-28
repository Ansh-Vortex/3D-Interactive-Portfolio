"use client";
import React from "react";
import projects, { Project } from "@/data/new-projects";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto md:min-h-[130vh] mt-48">
      <SectionHeader id="projects" title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-0 mt-12 pb-24">
        {projects.map((project, index) => (
          <ProjectCard key={project.src} project={project} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <div className="group relative w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl transition-all duration-500 hover:shadow-2xl hover:border-slate-700" style={{ aspectRatio: "3/2" }}>
      {/* Background Image */}
      <img
        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:blur-md group-hover:scale-110"
        src={project.src}
        alt={project.title}
        loading="lazy"
      />
      
      {/* Label/Category (Bubble) */}
      <div className="absolute top-4 left-4 z-20">
         {/* Original project had an always visible title at the bottom too but since it shows on hover, this is fine, or we can make the category tag visible */}
        <span className="bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 shadow-sm">
          {project.category}
        </span>
      </div>

      <div className="absolute bottom-4 left-4 z-20 group-hover:opacity-0 transition-opacity duration-300">
         <h3 className="text-white text-xl font-bold bg-black/60 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/10 shadow-sm">
           {project.title}
         </h3>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center z-10">
        <h3 className="text-white text-2xl font-bold mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">{project.title}</h3>
        <div className="flex gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 ease-out">
          {project.github && (
             <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-white text-black font-semibold rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors"
             >
               <FaGithub className="w-5 h-5" />
               GitHub
             </a>
          )}
          <a
             href={project.live}
             target="_blank"
             rel="noopener noreferrer"
             className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg flex items-center gap-2 hover:bg-blue-500 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Visit Site
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectsSection;
