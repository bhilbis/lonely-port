import {
  Code2,
  Coffee,
  Cpu,
  Layers,
  Monitor,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  hook: string;
  description: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  tech: string[];
  category: "web" | "mobile";
  githubUrl?: string;
  demoUrl?: string;
  role: string;
}

export const allProjects: ProjectItem[] = [
  {
    id: "ticketing-app",
    title: "Ticketing App",
    subtitle: "Web Dashboard",
    year: "2025",
    hook: "Real-time support queue & analytics dashboard.",
    description:
      "Full-stack ticketing system built with a Next.js frontend and Laravel REST API, backed by MySQL for tracking ticket status, priority, and resolution metrics.",
    challenge:
      "Unifying scattered support requests into a single interface where teams can triage tickets and monitor resolution progress clearly.",
    architecture:
      "Decoupled Next.js + TailwindCSS client communicating with Laravel API endpoints, relational MySQL storage, and Motion transitions.",
    highlights: [
      "Dashboard charts for ticket volume and status breakdown",
      "End-to-end ticket workflow from submission to close",
      "Responsive layout across desktop and mobile viewports",
    ],
    tech: ["Next.js", "Laravel", "TypeScript", "TailwindCSS", "Motion", "MySQL"],
    category: "web",
    githubUrl: "https://github.com/bhilbis/ukk-ticketing-app",
    role: "Full-Stack Developer",
  },
  {
    id: "peripheral",
    title: "Peripheral",
    subtitle: "Mobile E-Commerce",
    year: "2025",
    hook: "Mobile storefront for PC hardware & accessories.",
    description:
      "Cross-platform Flutter e-commerce app backed by Firebase, built for browsing computer peripherals, filtering specs, and managing orders smoothly.",
    challenge:
      "Keeping hardware specs readable on small screens without slowing down browsing or checkout.",
    architecture:
      "Flutter & Dart client with Firebase Authentication and real-time Cloud Firestore catalog synchronization.",
    highlights: [
      "Real-time product catalog & cart sync via Firebase",
      "Category filtering and clean product detail views",
      "Smooth 60fps native-feeling page transitions",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Cloud Firestore"],
    category: "mobile",
    githubUrl: "https://github.com/bhilbis/flutter-peripheral",
    role: "Mobile Developer",
  },
];

export const categories = [
  { id: "all", label: "All", icon: Layers },
  { id: "web", label: "Web", icon: Monitor },
  { id: "mobile", label: "Mobile", icon: Smartphone },
] as const;

export const techMarquee = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "Laravel",
  "Flutter",
  "MySQL",
  "Firebase",
  "Node.js",
];

export const capabilities = [
  {
    icon: Sparkles,
    title: "Frontend & Motion",
    description:
      "Responsive React and Next.js interfaces with purposeful motion, clean typography, and fast load times.",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description:
      "REST APIs and relational data modeling with Laravel, Node.js, MySQL, and Firebase.",
  },
  {
    icon: Cpu,
    title: "Mobile Apps",
    description:
      "Cross-platform Android & iOS applications built with Flutter and Dart.",
  },
];

export const interests = [
  { icon: Code2, title: "Clean Code" },
  { icon: Palette, title: "UI Systems" },
  { icon: Monitor, title: "Full-Stack Web" },
  { icon: Smartphone, title: "Flutter" },
  { icon: Coffee, title: "Coffee" },
  { icon: Zap, title: "Fast Iteration" },
];

export const experience = [
  {
    year: "2025 — Now",
    title: "Full-Stack Developer",
    org: "Freelance",
    description:
      "Building web applications and mobile products for clients—from UI implementation to backend APIs and deployment.",
  },
  {
    year: "Jul — Dec 2024",
    title: "Frontend Developer Intern",
    org: "3PM Solutions",
    description:
      "Implemented responsive, accessible user interfaces in production projects alongside designers and backend engineers.",
  },
  {
    year: "2022 — 2025",
    title: "Software Engineering",
    org: "SMKN 1 Purwosari",
    description:
      "Studied web development, databases, and software engineering fundamentals.",
  },
];

export const achievements = [
  {
    title: "Search Engine Optimization (SEO) with Squarespace",
    org: "Coursera Project Network",
    date: "Aug 2025",
    credential: "9HSN6738CCQ2",
  },
  {
    title: "Certificate of Competence — Junior Assistant Programmer",
    org: "BNSP",
    date: "Jul 2025 — Jul 2028",
    credential: "BNSP Certified",
  },
  {
    title: "Uji Kompetensi Keahlian",
    org: "Inagata Technosmith",
    date: "Feb 2025",
    credential: "149/SERF/IGT/II/2025",
  },
  {
    title: "Belajar Dasar Pemrograman Web",
    org: "Dicoding Indonesia",
    date: "Feb 2024 — Feb 2027",
    credential: "53XEYG2V0PRN",
  },
];

export const faqItems = [
  {
    question: "What kind of work do you take on?",
    answer:
      "Web apps, interactive company/portfolio sites, dashboards, and Flutter mobile apps. I handle both frontend UI/motion and backend integration.",
  },
  {
    question: "Are you available for freelance or full-time roles?",
    answer:
      "Yes—open to freelance projects as well as full-time or remote software developer positions.",
  },
  {
    question: "What is your main tech stack?",
    answer:
      "Next.js, React, TypeScript, Tailwind CSS, Motion/GSAP on the frontend; Laravel, Node.js, MySQL, and Firebase on the backend; Flutter for mobile.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A focused landing page or portfolio takes 1–2 weeks. Full-stack web or mobile MVPs usually take 3–6 weeks depending on scope.",
  },
];

export const socialLinks = {
  email: "bhilbis123@gmail.com",
  github: "https://github.com/bhilbis",
  linkedin: "https://www.linkedin.com/in/flexsy-bilbis-triwibowo/",
  instagram: "https://www.instagram.com/heyflexsy/",
};
