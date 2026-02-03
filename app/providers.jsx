"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "string-note-cards-settings";

const DEFAULT_SETTINGS = {
  strings: { 6: true, 5: true },
  cardsPerView: 3,
  notationModes: ["natural", "sharp", "flat"],
  progressMode: "manual",
  intervalSec: 4,
};

const detectLocale = () => {
  if (typeof navigator === "undefined") return "en";
  const language = navigator.language || "";
  return language.toLowerCase().startsWith("ko") ? "ko" : "en";
};

const defaultState = {
  settings: DEFAULT_SETTINGS,
  locale: "en",
  theme: "light",
};

const AppContext = createContext(null);

function loadStoredState() {
  if (typeof window === "undefined") return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      locale: parsed.locale || defaultState.locale,
      theme: parsed.theme || "light",
    };
  } catch (error) {
    return defaultState;
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(defaultState);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = state.theme;
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state.theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = loadStoredState();
    setState(stored);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  // Locale stays stable on first render to avoid hydration mismatch.

  const value = useMemo(
    () => ({
      ...state,
      setLocale: (locale) => setState((prev) => ({ ...prev, locale })),
      setTheme: (theme) => setState((prev) => ({ ...prev, theme })),
      setSettings: (updater) =>
        setState((prev) => ({
          ...prev,
          settings: typeof updater === "function" ? updater(prev.settings) : updater,
        })),
      resetSettings: () =>
        setState((prev) => ({
          ...prev,
          settings: DEFAULT_SETTINGS,
        })),
      resetAll: () => setState(defaultState),
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppStore must be used within AppProvider");
  }
  return context;
}
