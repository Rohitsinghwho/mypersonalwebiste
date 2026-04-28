import { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { PERSONAL_INFO, SKILLS } from "@/constants/personal";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about experience, values, and technical expertise.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading title="About Me" description={PERSONAL_INFO.longBio} />
      <section className="space-y-4 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">What I focus on</h2>
        <p className="text-muted-foreground">
          I care about clear product outcomes, scalable system design, and clean developer workflows. I enjoy owning features end-to-end and collaborating closely with design and product teams.
        </p>
      </section>
      <section className="space-y-4 rounded-2xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">Core stack</h2>
        <div className="flex flex-wrap gap-2">
          {SKILLS.flatMap((section) => section.items).map((skill) => (
            <span key={skill} className="rounded-full bg-muted px-3 py-1 text-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
