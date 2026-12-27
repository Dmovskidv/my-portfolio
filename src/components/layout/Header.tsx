import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { profile, monogram } from "../../content/profile";
import { LanguageSwitcher } from "../ui/LanguageSwitcher";

const sectionIds = ["about", "skills", "experience", "projects", "contact"] as const;

/** Sticky header — spec 3.1: text logo, anchor nav, EN/RU switcher, Download CV. */
export function Header() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLabel = (id: (typeof sectionIds)[number]): string => t.nav[id];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || menuOpen ? "border-line bg-background/95 backdrop-blur-sm" : "border-transparent bg-background"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#hero"
          className="flex items-center gap-2.5 rounded-md"
          aria-label={`${profile.name} — home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-sm font-bold text-background">
            {monogram}
          </span>
          <span className="hidden text-sm font-semibold text-foreground sm:block">{profile.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
            >
              {navLabel(id)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href={profile.cvUrl}
            download="Dmitriy_Dymovskiy_CV.pdf"
            className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-background transition-colors duration-200 hover:bg-lime-300 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {t.nav.downloadCv}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-foreground transition-colors duration-200 hover:border-accent hover:text-accent md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation menu — closes after a link is selected (spec 6.3). */}
      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-background px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-sm text-muted transition-colors duration-200 hover:bg-surface hover:text-foreground"
                >
                  {navLabel(id)}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-line pt-3">
              <a
                href={profile.cvUrl}
                download="Dmitriy_Dymovskiy_CV.pdf"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-background transition-colors duration-200 hover:bg-lime-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.nav.downloadCv}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
