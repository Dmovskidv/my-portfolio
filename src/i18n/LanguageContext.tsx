import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Language } from "../types";
import { en } from "./en";
import { ru } from "./ru";
import type { Translation } from "./en";

const STORAGE_KEY = "portfolio:lang";

const translations: Record<Language, Translation> = { en, ru };

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  /** Current translation dictionary. */
  t: Translation;
}

// Not a component export concern: the context object is intentionally exported
// alongside the provider for consumer hooks in this small app.
export const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "ru" ? "ru" : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);


  useEffect(() => {
    // Keep document language metadata in sync (spec 6.2).
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Persistence is best-effort; private-mode storage errors are ignored.
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: translations[lang] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// The hook intentionally lives beside the provider in this small single-page app;
// the eslint react-refresh rule about mixed exports is acknowledged, not suppressed.
/** Access the current language and translation dictionary. */
export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
