import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Chips, GlassTiltCard, Reveal, Section } from "./primitives";

const Experience = () => {
  const listRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <Section
      id="experience"
      eyebrow="Experience & Internships"
      title="Hands-on engineering across AI startups and production SaaS."
      subtitle="Three progressive internships building multi-tenant RAG systems, production SaaS platforms, Django ad-tech pipelines, and responsive web products."
    >
      <div ref={listRef} className="relative space-y-6 md:pl-12">
        {/* Static track */}
        <span
          aria-hidden
          className="absolute bottom-6 left-5 top-6 hidden w-px bg-border/60 md:block"
        />
        {/* Scroll-drawn luminous progress line */}
        <motion.span
          aria-hidden
          style={reduced ? undefined : { scaleY: lineScale, originY: 0 }}
          className="absolute bottom-6 left-5 top-6 hidden w-px bg-gradient-to-b from-blue-500 via-sky-400 to-violet-400 md:block"
        />

        {experience.map((job, idx) => (
          <Reveal key={job.id} delay={idx * 0.06} className="relative">
            {/* Timeline Anchor */}
            <span
              aria-hidden
              className="liquid-pill absolute -left-12 top-7 hidden h-10 w-10 items-center justify-center text-primary md:flex"
            >
              <Briefcase className="h-4 w-4" />
            </span>

            <GlassTiltCard max={2} className="p-5 sm:p-7">
              <article>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                        {job.roleType}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 shrink-0" />
                        {job.location}
                      </span>
                    </div>

                    <h3 className="pt-0.5 text-lg font-semibold text-foreground sm:text-xl">
                      {job.role}{" "}
                      <span className="font-normal text-muted-foreground">·</span>{" "}
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-primary hover:underline"
                        >
                          {job.company}
                          <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-primary">{job.company}</span>
                      )}
                    </h3>

                    <p className="font-mono text-[11px] text-muted-foreground">
                      {job.productContext}
                    </p>
                  </div>

                  <span className="w-fit shrink-0 rounded-full border border-black/10 bg-black/[0.04] px-3 py-1 font-mono text-xs text-muted-foreground dark:border-white/15 dark:bg-white/[0.06]">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-foreground/85">
                  {job.individualContributions.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                  {job.teamAndPlatformOutcomes.map((item) => (
                    <li key={item} className="flex gap-2.5 text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-black/[0.06] pt-4 dark:border-white/[0.08]">
                  <Chips items={job.tech} />
                </div>
              </article>
            </GlassTiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
