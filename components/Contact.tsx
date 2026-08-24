import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/resume";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { label: "GitHub", value: "github.com/bharat469", href: profile.github },
  { label: "LinkedIn", value: "linkedin.com/in/bharat-joshi", href: profile.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="section-shell py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great"
          description="Open to senior React Native / full-stack roles and interesting freelance projects. Reach out anytime."
        />
      </Reveal>

      <Reveal delay={100}>
        <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="glass-card flex items-center justify-between px-6 py-5 transition-colors hover:border-accent/50 hover:bg-white/10"
            >
              <span className="text-sm font-medium uppercase tracking-wide text-slate-400">{link.label}</span>
              <span className="font-medium text-white">{link.value}</span>
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-10 text-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-block rounded-full bg-accent px-8 py-3.5 font-semibold text-ink shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
          >
            Say Hello 👋
          </a>
        </div>
      </Reveal>
    </section>
  );
}
