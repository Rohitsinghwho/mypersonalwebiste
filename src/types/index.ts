export interface SocialLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured?: boolean;
}

export interface BlogFrontmatter {
  title: string;
  date: string;
  slug: string;
  tags: string[];
  excerpt: string;
  coverImage: string;
}

export interface BlogPost extends BlogFrontmatter {
  content: string;
  readingTime: string;
}
