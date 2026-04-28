import Link from "next/link";
import { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { PERSONAL_INFO, SKILLS } from "@/constants/personal";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Home",
  description: "Portfolio homepage with skills, projects, and contact section.",
};

export default function Home() {
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:space-y-16 sm:px-6 sm:py-10 lg:space-y-20 lg:px-8 lg:py-12">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/15 via-background to-background px-5 py-12 sm:rounded-3xl sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.25),transparent_45%)]" />
        <div className="relative max-w-2xl space-y-6">
          <p className="text-sm font-medium text-primary">{PERSONAL_INFO.title}</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{PERSONAL_INFO.name}</h1>
          <p className="text-base text-muted-foreground sm:text-lg">{PERSONAL_INFO.tagline}</p>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/projects"
              className="w-full rounded-full bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground sm:w-auto"
            >
              View My Work
            </Link>
            <Link
              href="/blog"
              className="w-full rounded-full border border-border px-6 py-3 text-center text-sm font-medium hover:bg-muted sm:w-auto"
            >
              Read Blog
            </Link>
          </div>
        </div>
      </section>

      <section id="about">
        <SectionHeading title="About" description={PERSONAL_INFO.shortBio} />
        <div className="grid gap-6 sm:gap-8 md:grid-cols-[120px_1fr]">
          <div className="mx-auto h-24 w-24 rounded-full bg-muted sm:h-28 sm:w-28 md:mx-0" aria-hidden />
          <div className="space-y-4">
            <p className="text-muted-foreground">{PERSONAL_INFO.longBio}</p>
            <a href={PERSONAL_INFO.resumeUrl} className="inline-flex rounded-full border border-border px-5 py-2 text-sm font-medium hover:bg-muted">
              Download Resume
            </a>
          </div>
        </div>
      </section>

      <section id="skills">
        <SectionHeading title="Skills" description="Technologies I use to design, build, and ship digital products." />
        <div className="grid gap-6 md:grid-cols-3">
          {SKILLS.map((category) => (
            <article key={category.title} className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-semibold">{category.title}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {category.items.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-semibold">
                      {skill.slice(0, 1)}
                    </span>
                    {skill}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects">
        <SectionHeading title="Featured Projects" description="A few projects that showcase product thinking and engineering quality." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-24">
        <SectionHeading title="Contact" description="Interested in collaborating? Reach out and I will get back to you soon." />
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-primary hover:underline">
              {PERSONAL_INFO.email}
            </a>
            <SocialLinks />
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
