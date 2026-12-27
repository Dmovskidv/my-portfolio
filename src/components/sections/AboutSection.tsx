import { useLanguage } from "../../i18n/LanguageContext";
import { Reveal } from "../ui/Reveal";

/** About Me — spec 3.3 / 4.1. */
export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-t border-line bg-surface/40">
      <div className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[240px_1fr] md:gap-16">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold tracking-eyebrow text-accent uppercase">
                {t.about.label}
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.about.heading}
              </h2>
            </div>
            <div className="flex max-w-2xl flex-col gap-5 border-l border-line pl-6 sm:pl-8">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-muted sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
