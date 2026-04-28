import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { BlogFrontmatter, BlogPost } from "@/types";

const postsDirectory = path.join(process.cwd(), "content/posts");

const getPostFilenames = (): string[] => {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs.readdirSync(postsDirectory).filter((file) => file.endsWith(".mdx"));
};

export const getAllPosts = (): BlogPost[] => {
  const files = getPostFilenames();

  return files
    .map((fileName) => {
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);
      const frontmatter = data as BlogFrontmatter;

      return {
        ...frontmatter,
        content,
        readingTime: readingTime(content).text,
      };
    })
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
};

export const getPostBySlug = (slug: string): BlogPost | null =>
  getAllPosts().find((post) => post.slug === slug) ?? null;

export const getRelatedPosts = (slug: string, tags: string[]): BlogPost[] =>
  getAllPosts()
    .filter((post) => post.slug !== slug && post.tags.some((tag) => tags.includes(tag)))
    .slice(0, 3);
