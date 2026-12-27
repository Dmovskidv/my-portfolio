import { useLanguage } from "../../i18n/LanguageContext";
import { experience } from "../../content/experience";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

/** Work experience — clean vertical timeline (spec 3.5). IT experience only. */
export function ExperienceSection() {
  const { t, lang } = useLanguage();

  return (
    <section id="experience" className="border-t border-line bg-surface/40">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading
            label={t.experience.label}
            heading={t.experience.heading}
            intro={t.experience.intro}
          />
        </Reveal>

        <div className="mt-12 flex flex-col">
          {experience.map((entry, index) => (
            <Reveal key={entry.company} delay={index * 80}>
              <ol className="relative flex flex-col border-l border-line pl-6 sm:pl-8">
                <li className="relative flex flex-col gap-3 pb-2">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[31px] h-2.5 w-2.5 rounded-full bg-accent sm:-left-[39px]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-lg font-semibold text-foreground">{entry.position[lang]}</h3>
                    <span className="rounded-md border border-line bg-card px-2.5 py-1 text-xs font-medium text-muted">
                      {entry.period[lang]}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-accent">{entry.company}</p>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {entry.description[lang]}
                  </p>
                </li>
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
