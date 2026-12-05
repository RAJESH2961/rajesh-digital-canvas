import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Download, Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { getGmailComposeUrl, site, socials } from "@/data/portfolio";
import { MagneticWrapper } from "./primitives";

const HEADLINE_WORDS = ["I", "build", "intelligent", "software", "for", "the", "real", "world."];

const HERO_METRICS = [
  { value: "3", label: "Internships" },
  { value: "9.2", label: "B.Tech CGPA" },
  { value: "250+", label: "LeetCode" },
  { value: "5+", label: "LLM APIs" },
];

const Hero = () => {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center pb-14 pt-24 sm:pb-16 sm:pt-28"
    >
      <div className="container-editorial relative z-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.div {...fadeUp(0)} className="mb-6 flex flex-wrap items-center justify-center gap-2">
            <span className="liquid-pill inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-foreground">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-emerald-400" />
              {site.availability}
            </span>
            <span className="liquid-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Tirupati, India
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(0.05)}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm"
          >
            {site.name} · {site.role}
          </motion.p>

          <h1
            className="mt-4 font-bold leading-[1.08] tracking-[-0.03em] text-foreground"
            style={{ fontSize: "clamp(2.15rem, 5.6vw, 4.4rem)" }}
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  word === "intelligent" || word === "software"
                    ? "mr-[0.24em] inline-block bg-gradient-to-r from-blue-500 via-sky-400 to-violet-400 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-violet-300"
                    : "mr-[0.24em] inline-block"
                }
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-lg"
          >
            {site.heroDescription}
          </motion.p>

          {/* Responsive CTAs */}
          <motion.div
            {...fadeUp(0.36)}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
          >
            <MagneticWrapper className="w-full sm:w-auto">
              <a
                href="#projects"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 text-sm font-semibold text-background shadow-lg transition-transform hover:scale-[1.02] sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </MagneticWrapper>

            <div className="flex w-full items-center justify-center gap-2.5 sm:w-auto">
              <a
                href="#contact"
                className="liquid-pill inline-flex h-12 flex-1 items-center justify-center px-5 text-sm font-semibold text-foreground transition-colors hover:text-primary sm:flex-initial"
              >
                Let's Build Something
              </a>

              <a
                href={site.resumeUrl}
                download={site.resumeFileName}
                className="liquid-pill inline-flex h-12 items-center justify-center gap-1.5 px-4 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Download className="h-4 w-4" />
                <span>Résumé</span>
              </a>
            </div>
          </motion.div>

          {/* Socials */}
          <motion.div {...fadeUp(0.42)} className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {[
              { href: socials.github, icon: Github, label: "GitHub" },
              { href: socials.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: socials.leetcode, icon: Code2, label: "LeetCode" },
              { href: getGmailComposeUrl(), icon: Mail, label: "Gmail" },
              { href: socials.whatsapp, icon: MessageCircle, label: "WhatsApp" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="liquid-pill inline-flex h-9 items-center gap-1.5 px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Icon className="h-3.5 w-3.5 text-primary" />
                <span>{label}</span>
              </a>
            ))}
          </motion.div>

          {/* Clean Liquid Glass Metrics Strip */}
          <motion.div
            {...fadeUp(0.48)}
            className="liquid-glass mt-10 grid w-full max-w-2xl grid-cols-2 gap-3 p-4 sm:grid-cols-4 sm:gap-4"
          >
            {HERO_METRICS.map((m) => (
              <div key={m.label} className="px-2 py-1 text-center">
                <p className="font-display text-xl font-bold text-foreground sm:text-2xl">{m.value}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{m.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={reduced ? undefined : { opacity: 0 }}
        animate={reduced ? undefined : { opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="mx-auto mt-10 hidden items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
};

export default Hero;
