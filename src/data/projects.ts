import { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    name: "Github Activity Notifier",
    description:
      "A webhook-based server that notifies users when issues or pull requests are raised on their repositories.",
    techStack: ["TypeScript", "Node.js", "Webhooks"],
    githubUrl: "https://github.com/Rohitsinghwho/Github-Activity-Notifier",
    liveUrl: "https://github.com/Rohitsinghwho/Github-Activity-Notifier",
    featured: true,
  },
  {
    name: "Token Bucket Rate Limitter",
    description:
      "Token bucket rate limiter implementation in Node.js for controlling API request throughput.",
    techStack: ["JavaScript", "Node.js", "Rate Limiting"],
    githubUrl: "https://github.com/Rohitsinghwho/Token-bucket-rate-limitter",
    liveUrl: "https://github.com/Rohitsinghwho/Token-bucket-rate-limitter",
    featured: false,
  },
  {
    name: "Job Portal Management Backend",
    description:
      "Backend service for a job portal with core authentication and job management APIs.",
    techStack: ["Node.js", "Express", "MongoDB", "REST API"],
    githubUrl: "https://github.com/Nex-Rohit/job-portal-mangement-backend",
    liveUrl: "https://github.com/Nex-Rohit/job-portal-mangement-backend",
    featured: true,
  },
  {
    name: "Broadcast Server",
    description: "A backend broadcasting server for real-time message distribution and event streaming.",
    techStack: ["JavaScript", "Node.js", "Realtime"],
    githubUrl: "https://github.com/Rohitsinghwho/Broadcast-server",
    liveUrl: "https://github.com/Rohitsinghwho/Broadcast-server",
  },
  {
    name: "URL Shortner",
    description:
      "A full-stack service that converts long URLs into short, shareable links with minimal URL strings.",
    techStack: ["JavaScript", "Node.js", "Redis", "Docker", "Jest"],
    githubUrl: "https://github.com/Rohitsinghwho/Url-shortner",
    liveUrl: "https://sort-url.netlify.app/",
    featured: true,
  },
  {
    name: "Medify",
    description:
      "A React + Vite web app to discover medical centers by location and book appointment slots.",
    techStack: ["React", "Vite", "Material UI", "Axios"],
    githubUrl: "https://github.com/Rohitsinghwho/medify",
    liveUrl: "https://github.com/Rohitsinghwho/medify",
  },
  {
    name: "Canteen Management System",
    description: "A simple MERN stack application for managing canteen menu items and orders.",
    techStack: ["MERN", "React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/Rohitsinghwho/CanteenMgtSystem",
    liveUrl: "https://github.com/Rohitsinghwho/CanteenMgtSystem",
  },
];
