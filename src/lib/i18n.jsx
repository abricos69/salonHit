"use client";

import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "lang";
const DEFAULT_LANG = "uk";

const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(DEFAULT_LANG);

  // Sync with the persisted choice once on mount (external store sync).
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ru" || saved === "uk") setLang(saved);
  }, []);

  // Persist + reflect on <html lang> when the choice changes.
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

// Pick a localized value from a { uk, ru } object (strings pass through).
export function t(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.uk ?? "";
}
