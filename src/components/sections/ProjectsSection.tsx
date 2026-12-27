import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { projects } from "../../content/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { Chip } from "../ui/Chip";
import { Reveal } from "../ui/Reveal";

/**
 * Selected projects — restrained responsive grid (spec 3.6).
 * Cards render only when `enabled` is true and content is verified;
 * a public link renders only when the owner supplied a real URL.
 */
export function ProjectsSection() {
  const { t, lang } = useLanguage();
  const visibleProjects = projects.filter((project) => project.enabled);

  if (visibleProjects.length === 0) return null;

  return (
    <section id="projects" className="border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading
            label={t.projects.label}
            heading={t.projects.heading}
            intro={t.projects.intro}
          />
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 60}>
              <article className="group flex h-full flex-col gap-4 rounded-xl border border-line bg-card p-6 transition-colors duration-200 hover:border-accent/50">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors duration-200 group-hover:text-accent"
                      >
                        {project.title[lang]}
                        <ArrowUpRight
                          className="h-4 w-4 text-muted transition-colors duration-200 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      project.title[lang]
                    )}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {project.summary[lang]}
                </p>

                <div className="mt-auto flex flex-col gap-2">
                  <span className="text-xs font-semibold tracking-eyebrow text-muted uppercase">
                    {t.projects.stackLabel}
                  </span>
                  <ul className="flex flex-wrap gap-2" aria-label={`${t.projects.stackLabel}: ${project.title[lang]}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech}>
                        <Chip label={tech} />
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
