import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Github } from "lucide-react";
import { projects, type ProjectCaseStudy } from "@/data/portfolio";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Chips, GlassTiltCard, Reveal, Section } from "./primitives";

type FilterOption = "All" | ProjectCaseStudy["category"];

const FILTERS: FilterOption[] = ["All", "Production SaaS", "GenAI & RAG", "AI Security", "Developer Tools"];

const Projects = () => {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.category === filter);
  }, [filter]);

  const displayed = filter === "All" && !showAll ? filtered.slice(0, 6) : filtered;

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Products & AI systems built for real-world use."
      subtitle="Click any project to inspect the problem statement, architecture, engineering challenges, and verified results."
    >
      {/* Responsive Category Filter Pills */}
      <Reveal className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((cat) => {
          const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                filter === cat
                  ? "bg-foreground text-background shadow-sm"
                  : "liquid-pill text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{cat}</span>
              <span className="font-mono text-[10px] opacity-70">{count}</span>
            </button>
          );
        })}
      </Reveal>

      {/* Clean Responsive Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.05} className="h-full">
            <GlassTiltCard className="flex flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] pb-3 dark:border-white/[0.08]">
                <span className="rounded-full bg-primary/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-primary">
                  {p.badge}
                </span>
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} on GitHub`}
                      className="transition-colors hover:text-foreground"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} live site`}
                      className="transition-colors hover:text-primary"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>

              {/* Simple Flow Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-1 rounded-xl border border-black/[0.06] bg-black/[0.025] px-3 py-2 font-mono text-[10px] dark:border-white/[0.08] dark:bg-white/[0.03]">
                {p.flowNodes.map((node, idx) => (
                  <span key={node} className="inline-flex items-center gap-1 text-foreground/85">
                    <span>{node}</span>
                    {idx < p.flowNodes.length - 1 && <span className="text-primary">→</span>}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-5">
                <Chips items={p.tech} limit={4} />

                <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3.5 dark:border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setSelected(p)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-[10px] text-muted-foreground">{p.category}</span>
                </div>
              </div>
            </GlassTiltCard>
          </Reveal>
        ))}
      </div>

      {filter === "All" && filtered.length > 6 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            className="liquid-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:text-primary"
          >
            {showAll ? (
              <>
                <ChevronUp className="h-4 w-4" />
                Show featured (6)
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                Show all {filtered.length} projects
              </>
            )}
          </button>
        </div>
      )}

      {/* Mobile-Responsive Case Study Dialog */}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="liquid-glass max-h-[85dvh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-2xl border-black/10 p-5 text-foreground dark:border-white/15 sm:p-7">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                    {selected.badge}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{selected.category}</span>
                </div>
                <DialogTitle className="pt-1.5 text-xl font-bold sm:text-2xl">{selected.title}</DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
                  {selected.tagline}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-3 space-y-3.5 text-sm">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <CaseBlock label="Problem" body={selected.problem} />
                  <CaseBlock label="Solution" body={selected.solution} />
                </div>

                <CaseBlock label="My Contribution" body={selected.contribution} />
                <CaseBlock label="Architecture" body={selected.architecture} mono />
                <CaseBlock label="Challenges" body={selected.challenges} />

                <div className="rounded-xl border border-black/[0.07] bg-black/[0.025] p-4 dark:border-white/[0.08] dark:bg-white/[0.04]">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Verified Outcomes
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-foreground/90">
                    {selected.results.map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="text-emerald-500">✓</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Stack
                  </p>
                  <Chips items={selected.tech} />
                </div>

                {(selected.liveUrl || selected.githubUrl) && (
                  <div className="flex flex-wrap gap-3 border-t border-black/[0.07] pt-4 dark:border-white/[0.08]">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-xs font-semibold text-background"
                      >
                        Live Site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="liquid-pill inline-flex h-10 items-center gap-2 px-5 text-xs font-semibold text-foreground"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
};

const CaseBlock = ({ label, body, mono }: { label: string; body: string; mono?: boolean }) => (
  <div className="rounded-xl border border-black/[0.07] bg-black/[0.025] p-4 dark:border-white/[0.08] dark:bg-white/[0.04]">
    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-primary">{label}</p>
    <p className={cn("mt-1.5 leading-relaxed text-foreground/90", mono ? "font-mono text-xs" : "text-sm")}>
      {body}
    </p>
  </div>
);

export default Projects;
