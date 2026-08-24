import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { companyProjects, personalProjects } from "@/data/resume";

type Project = {
  name: string;
  stack: string;
  points: string[];
  link?: string;
  linkLabel?: string;
};

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="group glass-card flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:border-accent/40">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-accent hover:text-accent"
            >
              {project.linkLabel ?? "View Live"} ↗
            </a>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-accent/80">{project.stack}</p>
        <ul className="mt-4 flex-1 space-y-2">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-300">
              <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/70" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function ProjectGroup({
  title,
  description,
  projects,
}: {
  title: string;
  description: string;
  projects: Project[];
}) {
  return (
    <div className="mb-16 last:mb-0">
      <Reveal>
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="mt-2 text-slate-300">{description}</p>
          <div className="mt-4 h-px w-full bg-gradient-to-r from-accent/40 via-white/10 to-transparent" />
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} delay={i * 80} />
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-shell py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Projects"
          title="Selected Work"
          description="A mix of flagship production features built on the job and independent projects built on my own time."
        />
      </Reveal>

      <ProjectGroup
        title="Company Projects"
        description="Production features shipped as part of client and employer engagements."
        projects={companyProjects}
      />

      <ProjectGroup
        title="Personal Projects"
        description="Independent builds — from live deployed apps to demo videos of in-progress work."
        projects={personalProjects}
      />
    </section>
  );
}
