import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="section-shell py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Experience"
          title="Work History"
          description="Four+ years shipping React Native and full-stack products across fintech, banking, and consumer apps."
        />
      </Reveal>

      <div className="relative">
        <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent via-white/20 to-transparent sm:block" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.company + job.period} delay={i * 80}>
              <div className="relative pl-0 sm:pl-10">
                <span className="absolute left-0 top-2 hidden h-4 w-4 rounded-full border-2 border-accent bg-ink sm:block" />

                <div className="glass-card p-6 transition-colors hover:border-accent/40">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                    <span className="text-sm font-medium text-accent">{job.period}</span>
                  </div>
                  <p className="mt-1 font-medium text-slate-200">{job.company}</p>
                  {job.subtitle && (
                    <p className="mt-0.5 text-sm italic text-slate-400">{job.subtitle}</p>
                  )}
                  <ul className="mt-4 space-y-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/70" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
