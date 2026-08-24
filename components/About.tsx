import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/resume";

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "10M+", label: "App Downloads" },
  { value: "5", label: "Companies" },
  { value: "5", label: "Shipped Projects" },
];

export default function About() {
  return (
    <section id="about" className="section-shell py-24">
      <Reveal>
        <SectionHeading eyebrow="About Me" title="Building reliable products at scale" />
      </Reveal>

      <Reveal delay={100}>
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-slate-200/90">
          {profile.summary}
        </p>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card px-4 py-6 text-center">
              <div className="text-3xl font-extrabold text-accent sm:text-4xl">{stat.value}</div>
              <div className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-300 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
