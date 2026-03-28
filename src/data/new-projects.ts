export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "readme-maker",
    category: "GitHub Readme",
    title: "Readme Maker",
    src: "/assets/projects/readme-maker.png",
    github: "https://github.com/Ansh-Vortex/Readme-Maker",
    live: "https://readme-maker.anshvortex.me/",
  },
  {
    id: "chess-analyzer",
    category: "Chess",
    title: "Chess Game-Reviewer",
    src: "/assets/projects/chess-analyzer.png",
    github: "https://github.com/Ansh-Vortex/Game-Analyzer",
    live: "https://vortex-game-analyzer.onrender.com/",
  },
  {
    id: "bday-template",
    category: "Template",
    title: "Birthday Website",
    src: "/assets/projects/birthday.png",
    github: "https://github.com/Ansh-Vortex/bday-project-template",
    live: "https://bday-template-iota.vercel.app/",
  },
  {
    id: "love-lens",
    category: "Analyzer",
    title: "Love Lens",
    src: "/assets/projects/love-lens.png",
    github: "https://github.com/Ansh-Vortex/LoveLens",
    live: "https://lovee-lens.vercel.app/",
  },
  {
    id: "optivai",
    category: "Founder",
    title: "Optivai",
    src: "/assets/projects/optivai.png",
    live: "https://optivai.in",
  },
  {
    id: "r8-devs",
    category: "Community",
    title: "R8 Devs",
    src: "/assets/projects/r8devs.png",
    live: "https://r8dev.tech",
  },
];

export default projects;
