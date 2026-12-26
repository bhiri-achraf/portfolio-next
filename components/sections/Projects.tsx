import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="flex flex-col gap-10 pt-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="text-sm font-medium uppercase tracking-widest text-accent">Portfolio</span>
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">My Latest Projects</h2>
        <p className="max-w-xl text-zinc-600">
          Full-stack apps built end to end, from the API to the interface: an online store, cloud storage, a hiring platform, an ERP and live trolley tracking.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
