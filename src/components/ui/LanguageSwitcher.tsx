import { useLanguage } from "../../i18n/LanguageContext";
import type { Language } from "../../types";

const languages: { id: Language; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "ru", label: "RU" },
];

/** Compact EN / RU switcher. Switching never reloads the page (spec 6.2). */
export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Website language / Язык сайта"
      className="flex items-center rounded-lg border border-line bg-surface p-0.5"
    >
      {languages.map((item) => {
        const isActive = item.id === lang;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setLang(item.id)}
            aria-pressed={isActive}
            className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-200 ${
              isActive ? "bg-accent text-background" : "text-muted hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
