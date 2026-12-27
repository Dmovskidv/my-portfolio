import { ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/BrandIcons";
import { useLanguage } from "../../i18n/LanguageContext";
import { profile } from "../../content/profile";

/** Footer — name, role label, dynamic year, configured social links, back to top. */
export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 py-10 sm:flex-row sm:px-6">
        <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
          <span className="text-sm font-semibold text-foreground">{profile.name}</span>
          <span className="text-xs text-muted">{t.footer.role}</span>
          <span className="text-xs text-muted">© {year}</span>
        </div>

        <div className="flex items-center gap-3">
          {profile.linkedinUrl ? (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.linkedin}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          ) : null}
          {profile.githubUrl ? (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.github}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
          ) : null}
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-200 hover:text-foreground"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto w-full max-w-5xl px-4 py-4 text-center text-xs text-muted sm:px-6">
          {t.footer.text}
        </p>
      </div>
    </footer>
  );
}
