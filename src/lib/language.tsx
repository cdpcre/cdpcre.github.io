"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";

type Lang = "en" | "it";

const LanguageContext = createContext<{
  lang: Lang;
  setLang: (lang: Lang) => void;
}>({ lang: "en", setLang: () => {} });

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getLang(): Lang {
  return localStorage.getItem("lang") === "it" ? "it" : "en";
}

// The exported HTML is in English, so crawlers and link previews can read it.
function getServerLang(): Lang {
  return "en";
}

function setLang(l: Lang) {
  localStorage.setItem("lang", l);
  listeners.forEach((notify) => notify());
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getLang, getServerLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    // Set in layout.tsx to avoid a flash of English for Italian readers.
    if (lang === getLang()) delete document.documentElement.dataset.langPending;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export const t = {
  en: {
    blog: "Blog",
    projects: "Projects",
    cv: "Curriculum Vitae",
    tags: "Tags",
    language: "Language",
    back: "← Back",
    noPosts: "No posts yet.",
    noProjects: "No projects yet.",
    workProjects: "Work",
    personalProjects: "Personal",
    latestCommits: "latest commits:",
    viewProject: "View project →",
    madeWith: "made with pixels & gradients",
    projectsIntro:
      "A selection of algorithms and systems I've built from real-time computer vision on embedded hardware to multi-modal ML.",
    allPosts: "← All posts",
  },
  it: {
    blog: "Blog",
    projects: "Progetti",
    cv: "Curriculum Vitae",
    tags: "Tag",
    language: "Lingua",
    back: "← Indietro",
    noPosts: "Nessun articolo.",
    noProjects: "Nessun progetto.",
    workProjects: "Lavoro",
    personalProjects: "Personali",
    latestCommits: "ultimi commit:",
    viewProject: "Vedi progetto →",
    madeWith: "fatto con pixel e gradienti",
    projectsIntro:
      "Una selezione di algoritmi e sistemi che ho costruito dalla computer vision real-time su hardware embedded al ML multi-modale.",
    allPosts: "← Tutti gli articoli",
  },
} as const;
