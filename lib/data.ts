export const profile = {
  name: "Andreu Hernanz",
  roles: ["Full Stack Developer", "Game Developer"],
  tagline: "Full Stack Developer & Game Developer",
  location: "Sant Cugat, Barcelona",
  email: "andreu.hernanz@gmail.com",
  phone: "+34 634 434 111",
  summary:
    "Passionate full-stack developer with a strong foundation in front-end and back-end development, UI/UX design, and scalable application architecture. With a background in game development, I bring an eye for interactive, immersive experiences to the web. Quick learner, creative problem solver, and team player committed to delivering high-quality projects on time.",
  links: {
    github: "https://github.com/AndreuHernanz",
    linkedin:
      "https://www.linkedin.com/in/andreu-hernanz-ib%C3%A1%C3%B1ez-85a492247",
    portfolio: "https://andreuhernanz.myportfolio.com",
  },
  availability: "Immediately",
  transport: "Driving license + own vehicle",
};

export const languages = [
  { name: "Catalan", level: "Native" },
  { name: "Spanish", level: "Native" },
  { name: "English", level: "Professional" },
];

export const skills = [
  {
    category: "Programming",
    items: ["C / C++", "C#", "JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Web & Mobile (MERN)",
    items: ["React", "React Native", "Node.js", "Express", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Game Development",
    items: ["Unity", "Unreal Engine", "VR (Auto Hand)", "HP Reverb G2 Omnicept"],
  },
  {
    category: "Design & 3D",
    items: ["Photoshop", "Illustrator", "Premiere", "3DS Max", "Blender"],
  },
  {
    category: "Workflow",
    items: ["Git (collaborative)", "UI/UX", "Responsive design"],
  },
];

export const experience = [
  {
    role: "Fullstack Developer Internship",
    company: "Barcelona Code School (BCS)",
    period: "May 2025 – Present",
    points: ["Fixing and developing Web and App projects with React and React Native."],
  },
  {
    role: "Unreal Developer",
    company: "Interactive Installation",
    period: "Oct 2024 – Present",
    points: [
      "A real-life room where two people move among surrounding screens, interacting with the environment as they explore.",
      "Developed the technical aspects of the project using Unreal Engine.",
    ],
  },
  {
    role: "Interactive Mapping Developer",
    company: "OnionLab / CacaoCinema",
    period: "Nov 2022 – Jan 2023",
    points: [
      "Developed an interactive Christmas projection on the facade of the Barcelona City Hall.",
      "Implemented user request-based item spawns and set up Unreal Engine scenes.",
    ],
  },
  {
    role: "VR Developer",
    company: "HP Reverb G2 Omnicept",
    period: "Jul 2022",
    points: [
      "Developed a VR project using Unity to showcase headset capabilities including eye tracking, mouth reading, and biometric sensors.",
    ],
  },
  {
    role: "UI/UX Developer",
    company: "Ludens Proj (Casio Spain Collaboration)",
    period: "Sep 2020 – Aug 2021",
    points: [
      "Developed a serious game for the Casio fx-CG50 calculator, helping high school students learn mathematical concepts through interactive puzzles.",
      "Built mobile and tablet versions using Unity.",
    ],
  },
];

export const education = [
  {
    title: "Full Stack Developer Bootcamp",
    school: "Barcelona Code School",
    period: "Jan 2025 – Mar 2025",
    detail: "Intensive full-stack training — MERN stack: MongoDB, Express, React, Node.",
  },
  {
    title: "Degree in Game Development & Interactive Digital Content",
    school: "ENTI, University of Barcelona",
    period: "2018 – 2024",
    detail: "Undergraduate degree focused on games, interactive media and real-time graphics.",
  },
];

/* The landing page filters projects by discipline with a radio group. Each
   project declares which one it belongs to; the labels live in `disciplines`
   so the filter UI stays driven by data. */
export type Discipline = "fullstack" | "game";

export const disciplines: { id: Discipline; label: string }[] = [
  { id: "fullstack", label: "Fullstack dev" },
  { id: "game", label: "Game dev" },
];

export const projects: {
  name: string;
  description: string;
  tags: string[];
  url: string;
  discipline: Discipline;
}[] = [
  {
    name: "Mr Shake Shop",
    description: "E-commerce web project built and maintained during work at BCS.",
    tags: ["React", "Web"],
    url: "http://www.mrshake.shop/",
    discipline: "fullstack",
  },
  {
    name: "Goovide",
    description: "Final Degree Project — an interactive game experience.",
    tags: ["Unreal Engine", "Game"],
    url: "https://grand-puppeteer.itch.io/goovide",
    discipline: "game",
  },
  {
    name: "Into The Groove",
    description: "A rhythm-driven interactive game experience.",
    tags: ["Unity", "Game"],
    url: "https://asynchron.itch.io/into-the-groove",
    discipline: "game",
  },
];
