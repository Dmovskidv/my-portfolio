import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";
import { useLanguage } from "../../i18n/LanguageContext";
import { profile } from "../../content";
import { ActionLink } from "../ui/ActionLink";
import { Reveal } from "../ui/Reveal";

export function ContactSection() {
  const { t } = useLanguage();

  const hasEmail = Boolean(profile.email);
  const hasSocial = Boolean(profile.linkedinUrl || profile.githubUrl);
  const hasAnyAction = hasEmail || hasSocial;

  return (
    <section id="contact" className="border-t border-line bg-surface/40">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-24">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="text-xs font-semibold tracking-eyebrow text-accent uppercase">
            {t.contact.label}
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.contact.heading}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-muted">{t.contact.body}</p>

          {hasAnyAction ? (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              {profile.email ? (
                <ActionLink
                  variant="primary"
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
                  external
                  className="min-w-44"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t.contact.emailLabel}
                </ActionLink>
              ) : null}
              {profile.linkedinUrl ? (
                <ActionLink
                  variant="secondary"
                  href={profile.linkedinUrl}
                  external
                  className="min-w-44"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  {t.contact.linkedinLabel}
                </ActionLink>
              ) : null}
              {profile.githubUrl ? (
                <ActionLink variant="secondary" href={profile.githubUrl} external>
                  <GitHubIcon className="h-4 w-4" />
                  {t.contact.githubLabel}
                </ActionLink>
              ) : null}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted/70">{t.contact.noLinksNote}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
