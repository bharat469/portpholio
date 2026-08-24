import Image from "next/image";
import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* ambient glow shapes */}
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 animate-float rounded-full bg-teal/40 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 animate-float rounded-full bg-accent/20 blur-3xl"
        style={{ animationDelay: "2s" }}
      />

      <div className="section-shell relative z-10 grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-accent">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            Available for opportunities
          </p>

          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            Hi, I&apos;m {profile.name.split(" ")[0]}
            <span className="text-accent">.</span>
            <br />
            {profile.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
            >
              Get In Touch
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
            <span>📍 {profile.location}</span>
            <span>📞 {profile.phone}</span>
            <span>✉️ {profile.email}</span>
          </div>
        </div>

        <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 md:h-96 md:w-96">
          <div className="absolute inset-0 animate-float rounded-full bg-gradient-to-br from-accent/30 via-teal/40 to-transparent blur-2xl" />
          <div className="glass-card relative h-full w-full overflow-hidden rounded-3xl">
            <Image
              src="/assets/coder.gif"
              alt="Animated illustration of a developer coding"
              fill
              unoptimized
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
