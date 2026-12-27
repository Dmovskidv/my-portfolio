import { Code2, Database, MonitorSmartphone, Radio, Server, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { skillCategories } from "../../content/skills";
import { SectionHeading } from "../ui/SectionHeading";
import { Chip } from "../ui/Chip";
import { Reveal } from "../ui/Reveal";

const categoryIcons: Record<string, LucideIcon> = {
  frontend: MonitorSmartphone,
  backend: Server,
  languages: Code2,
  databases: Database,
  "caching-messaging": Radio,
  tools: Wrench,
};

/** Technical skills — grouped chips, no skill-level meters (spec 3.4). */
export function SkillsSection() {
  const { t, lang } = useLanguage();

  return (
    <section id="skills" className="border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading label={t.skills.label} heading={t.skills.heading} intro={t.skills.intro} />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            return (
              <Reveal key={category.id} delay={index * 60}>
                <div className="flex h-full flex-col gap-4 rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-accent/50">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-accent">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      {category.label[lang]}
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-2" aria-label={category.label[lang]}>
                    {category.items.map((item) => (
                      <li key={item}>
                        <Chip label={item} />
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
