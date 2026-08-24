import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/resume";

export default function Skills() {
  return (
    <section id="skills" className="section-shell py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="Technical Toolbox"
          description="Technologies and practices I use to design, build, and ship production mobile and full-stack applications."
        />
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 100}>
            <div className="glass-card h-full p-6 transition-colors hover:border-accent/40">
              <h3 className="mb-4 text-lg font-semibold text-white">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
