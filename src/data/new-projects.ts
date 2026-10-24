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
    id: "optivai",
    category: "Founder",
    title: "Optivai",
    src: "/assets/projects/optivai.png",
    live: "https://optivai.in",
  },
];

export default projects;
