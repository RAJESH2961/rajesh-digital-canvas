import { GraduationCap, Layers } from "lucide-react";
import { aboutContent, education, site } from "@/data/portfolio";
import { Reveal, Section } from "./primitives";

const About = () => (
  <Section
    id="about"
    eyebrow={aboutContent.eyebrow}
    title={aboutContent.title}
  >
    <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
      {/* Portrait & Academic Glass Column */}
      <Reveal className="space-y-5">
        <div className="liquid-glass overflow-hidden p-3">
          <div className="relative overflow-hidden rounded-xl">
            <img
              src={site.portraitImage}
              alt={`${site.name} portrait`}
              className="aspect-[4/4.2] w-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
              <p className="text-sm font-semibold">{site.name}</p>
              <p className="text-xs text-white/80">{site.location}</p>
            </div>
          </div>
        </div>

        {/* Education Credentials */}
        <div className="liquid-glass p-5 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <GraduationCap className="h-4 w-4" />
            <span>Academic Foundation</span>
          </div>
          <div className="space-y-3.5">
            {education.map((ed) => (
              <div
                key={ed.degree}
                className="rounded-xl border border-black/[0.06] bg-black/[0.025] p-3.5 dark:border-white/[0.08] dark:bg-white/[0.03]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">{ed.degree}</p>
                  <span className="font-mono text-[11px] text-muted-foreground">{ed.period}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{ed.institution}</p>
                <p className="mt-2 font-mono text-xs font-medium text-primary">{ed.score}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Editorial Narrative & Engineering Pillars */}
      <Reveal delay={0.08} className="space-y-6">
        <div className="liquid-glass p-6 sm:p-8">
          <div className="space-y-5 text-base leading-[1.75] text-foreground/90 sm:text-[17px]">
            {aboutContent.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {aboutContent.highlights.map((item) => (
            <div key={item.label} className="liquid-glass-interactive p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                <Layers className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </div>
              <p className="mt-2 text-sm font-semibold leading-snug text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  </Section>
);

export default About;
