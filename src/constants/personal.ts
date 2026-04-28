import { SkillCategory, SocialLink } from "@/types";

export const PERSONAL_INFO = {
  name: "Rohit Singh",
  title: "Full Stack Developer",
  tagline: "I design and build scalable web products with delightful user experiences.",
  shortBio:
    "I am a full stack developer focused on building reliable products with clean architecture, fast performance, and thoughtful UX.",
  longBio:
    "I enjoy turning product ideas into real-world applications by combining frontend craft with robust backend systems. My work centers on performance, developer experience, and maintainable code. Outside coding, I write engineering notes and share practical lessons from projects.",
  email: "developmentbyrohit@gmail.com",
  resumeUrl: "/resume.pdf",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Twitter", href: "https://x.com" },
];

export const SKILLS: SkillCategory[] = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express", "PostgreSQL", "Prisma"] },
  { title: "Tools", items: ["Git", "Docker", "Vercel", "Figma"] },
];
