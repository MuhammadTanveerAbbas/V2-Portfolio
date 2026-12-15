import { kebabCase } from "../../utils/utils";
import { Project } from "../../types";

const projects: Project[] = [
  {
    id: 0,
    icon: "gem",
    title: "Aurielle Jewellery",
    desc: "An elegant marketing website for a premium jewellery brand, with interactive product galleries, brand storytelling and a mobile first design.",
    img: "/static/projects/Aurielle-Jewellers-Shot.png",
    link: "https://aurielle-jewellery.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/aurielle-jewellery",
    tags: ["React", "Redux", "TailwindCSS", "Vite"],
  },
  {
    id: 1,
    icon: "drink",
    title: "Zestymint",
    desc: "A cinematic, scroll powered drink website with GSAP animations, parallax effects and video driven storytelling.",
    img: "/static/projects/Zestymint-Shot.png",
    link: "https://zestymint.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/zestymint",
    tags: ["React", "GSAP", "TailwindCSS", "Vite", "JavaScript"],
  },
  {
    id: 2,
    title: "Apex VPS",
    desc: "Landing page for Apex VPS.",
    img: "/static/projects/Apex-VPS-Shots.png",
    link: "https://apex-vps.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/Apex-VPS",
    tags: ["React", "TailwindCSS"],
  },
  {
    id: 3,
    title: "Axel",
    desc: "Landing page for Axel.",
    img: "/static/projects/Axel-Shot.png",
    link: "https://axel-ai-landing-page.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/Axel-AI-Landing-Page",
    tags: ["React", "TailwindCSS"],
  },
  {
    id: 4,
    title: "Layers Editor",
    desc: "Landing page for Layers Editor.",
    img: "/static/projects/Layers-Editor-Shot.png",
    link: "https://layers-editor-landing-page.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/Layers-Editor-Landing-Page",
    tags: ["React", "TailwindCSS"],
  },
  {
    id: 5,
    title: "Nexcy",
    desc: "Landing page for Nexcy.",
    img: "/static/projects/Nexcy-Shot.png",
    link: "https://nexcy.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/Nexcy",
    tags: ["React", "TailwindCSS"],
  },
  {
    id: 6,
    title: "Opsync",
    desc: "Landing page for Opsync.",
    img: "/static/projects/Opsync-Shot.png",
    link: "https://opsync-io.vercel.app",
    github: "https://github.com/MuhammadTanveerAbbas/opsync",
    tags: ["React", "TailwindCSS"],
  },
];

export const allTags = [];

projects.forEach((project) => {
  project.tags.forEach((tag) => !allTags.includes(tag) && allTags.push(tag));
});

export const allKebabTags = allTags.map((tag) => kebabCase(tag));

export default projects;
