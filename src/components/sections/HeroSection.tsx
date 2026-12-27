import { Download, Mail, MapPin } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { profile, monogram } from "../../content/profile";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";

/**
 * Hero — typography-led composition with an "DD" monogram as the visual anchor.
 * No AI portrait or stock photo (spec 3.2 / 5.6).
 */
export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section id="hero" className="flex min-h-[calc(100svh-4rem)] items-center pt-16">
      <div className="mx-auto grid w-full max-w-5xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_auto] md:gap-16">
        <Reveal>
          <div className="flex flex-col items-start gap-5">
            <span className="text-xs font-semibold tracking-eyebrow text-accent uppercase">
              {t.hero.eyebrow}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="text-xl font-semibold text-accent sm:text-2xl">{t.hero.title}</p>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {t.hero.description}
            </p>

            <p className="inline-flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              {t.hero.location}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-3">
              <ActionLink variant="primary" href={profile.cvUrl} download="Dmitriy_Dymovskiy_CV.pdf">
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.hero.primary}
              </ActionLink>
              <ActionLink variant="secondary" href="#contact">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t.hero.secondary}
              </ActionLink>
            </div>

            <p className="mt-2 text-sm text-muted">{t.hero.techLine}</p>
          </div>
        </Reveal>

        <Reveal delay={150} className="hidden md:block">
          <div
            aria-hidden="true"
            className="relative flex h-64 w-64 items-center justify-center rounded-2xl border border-line bg-surface lg:h-72 lg:w-72"
          >
            <span className="absolute top-6 right-6 h-2 w-2 rounded-full bg-accent" />
            <span className="select-none text-7xl font-bold tracking-tight text-foreground lg:text-8xl">
              {monogram}
            </span>
            <span className="absolute bottom-6 left-6 h-8 w-8 rounded-md border border-line" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
