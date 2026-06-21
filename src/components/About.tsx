import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "MongoDB",
  "REST APIs",
  "GraphQL",
  "Docker",
  "AWS",
  "Tailwind CSS",
  "Git",
];

export default function About() {
  return (
    <Section id="about" className="border-t border-slate-800">
      <SectionHeading label="Get to know me" title="About" />

      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4 text-slate-400 leading-relaxed">
          <p>
            I&apos;m a fullstack developer with a passion for building web
            applications that are fast, accessible, and genuinely useful. I enjoy
            working across the entire stack — from designing database schemas to
            crafting smooth, responsive interfaces.
          </p>
          <p>
            I care deeply about code quality, clear abstractions, and shipping
            products that real people use. When I&apos;m not coding, you&apos;ll
            find me reading about system design, contributing to open source, or
            experimenting with new tech.
          </p>
          <p>
            I&apos;m currently open to full-time opportunities and freelance
            projects. If you&apos;re building something interesting, let&apos;s
            talk.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest text-slate-400">
            Tech I work with
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-sm font-mono bg-slate-800 text-indigo-300 border border-slate-700 rounded-lg hover:border-indigo-500 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
