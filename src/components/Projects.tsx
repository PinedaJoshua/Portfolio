import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading label="What I've built" title="Projects" />
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
