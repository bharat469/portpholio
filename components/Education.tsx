import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/resume";

export default function Education() {
  return (
    <section id="education" className="section-shell py-24">
      <Reveal>
        <SectionHeading eyebrow="Education" title="Academic Background" />
      </Reveal>

      <div className="mx-auto max-w-2xl space-y-6">
        {education.map((edu, i) => (
          <Reveal key={edu.school} delay={i * 80}>
            <div className="glass-card flex flex-wrap items-center justify-between gap-2 p-6">
              <div>
                <h3 className="text-lg font-semibold text-white">{edu.degree}</h3>
                <p className="mt-1 text-slate-300">{edu.school}</p>
              </div>
              <span className="text-sm font-medium text-accent">{edu.period}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
