import { useState } from "react";
import { Cpu, Database, Layout, Server } from "lucide-react";
import { skillCategories, type SkillCategoryId } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, Section } from "./primitives";

const CATEGORY_ICON: Record<SkillCategoryId, typeof Cpu> = {
  ai: Cpu,
  frontend: Layout,
  backend: Server,
  infra: Database,
};

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState<{ cat: SkillCategoryId; name: string; context: string } | null>(
    null,
  );

  return (
    <Section
      id="skills"
      eyebrow="Skills & Stack"
      title="Technologies I ship with in production."
      subtitle="Select any skill to see how it is applied across real products and backend systems."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((cat, idx) => {
          const Icon = CATEGORY_ICON[cat.id];
          const activeInCat = selectedSkill?.cat === cat.id ? selectedSkill : null;

          return (
            <Reveal key={cat.id} delay={idx * 0.05} className="h-full">
              <div className="liquid-glass-interactive flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground sm:text-lg">{cat.title}</h3>
                      <p className="text-xs text-muted-foreground">{cat.tagline}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => {
                      const isActive = selectedSkill?.cat === cat.id && selectedSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() =>
                            setSelectedSkill(
                              isActive ? null : { cat: cat.id, name: skill.name, context: skill.context },
                            )
                          }
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-xs font-medium transition-all",
                            isActive
                              ? "border-primary/60 bg-primary/15 text-foreground shadow-sm"
                              : "border-black/[0.08] bg-black/[0.03] text-foreground/80 hover:border-primary/40 dark:border-white/[0.1] dark:bg-white/[0.04]",
                          )}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {activeInCat && (
                  <div className="mt-4 rounded-xl border border-black/[0.06] bg-black/[0.03] p-3.5 text-xs leading-relaxed text-muted-foreground dark:border-white/[0.08] dark:bg-white/[0.04]">
                    <span className="font-semibold text-primary">{activeInCat.name}: </span>
                    {activeInCat.context}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
};

export default Skills;
