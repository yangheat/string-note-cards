"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import ChordSettingsPanel from "@/components/ChordSettingsPanel.jsx";
import Controls from "@/components/Controls.jsx";
import { useAppStore } from "@/app/providers.jsx";
import { t } from "@/lib/i18n.js";
import { Label } from "@/components/ui/label.jsx";
import { Card, CardContent, CardHeader } from "@/components/ui/card.jsx";

const STORAGE_KEY = "chord-card-preferences";
const ROOTS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const QUALITIES = [
  { key: "maj", label: "Major", suffix: "" },
  { key: "min", label: "Minor", suffix: "m" },
  { key: "7", label: "7", suffix: "7" },
  { key: "maj7", label: "maj7", suffix: "maj7" },
  { key: "m7", label: "m7", suffix: "m7" },
  { key: "dim", label: "dim", suffix: "dim" },
];

const loadPreferences = () => {
  if (typeof window === "undefined") {
    return {
      qualities: ["maj", "min"],
      cardsPerView: 3,
      progressMode: "manual",
      intervalSec: 3,
    };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const buildChordDeck = (qualities) => {
  const selected = new Set(qualities);
  return ROOTS.flatMap((root) =>
    QUALITIES.filter((quality) => selected.has(quality.key)).map((quality) => ({
      id: `${root}-${quality.key}`,
      label: `${root}${quality.suffix}`,
    }))
  );
};

const pickUnique = (pool, count, previousIds) => {
  if (pool.length === 0) return [];
  const fallback = pool.slice();
  const available =
    previousIds.length > 0 ? pool.filter((item) => !previousIds.includes(item.id)) : pool;
  const source = available.length >= count ? available : fallback;
  const shuffled = source.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export default function ChordCardsPage() {
  const { locale } = useAppStore();
  const [initial] = useState(
    () =>
      loadPreferences() || {
        qualities: ["maj", "min"],
        cardsPerView: 3,
        progressMode: "manual",
        intervalSec: 4,
      }
  );
  const [qualities, setQualities] = useState(initial.qualities);
  const [cardsPerView, setCardsPerView] = useState(initial.cardsPerView);
  const [progressMode, setProgressMode] = useState(initial.progressMode);
  const [intervalSec, setIntervalSec] = useState(initial.intervalSec);
  const [cards, setCards] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const resetDefaults = () => {
    setQualities(["maj", "min"]);
    setCardsPerView(3);
    setProgressMode("manual");
    setIntervalSec(4);
    setIsPaused(false);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ qualities, cardsPerView, progressMode, intervalSec })
    );
  }, [qualities, cardsPerView, progressMode, intervalSec]);

  const deck = useMemo(() => buildChordDeck(qualities), [qualities]);
  const normalizedCount = clamp(Number(cardsPerView) || 1, 1, 6);

  const handleNext = useCallback(() => {
    const previousIds = cards.map((card) => card.id);
    setCards(pickUnique(deck, normalizedCount, previousIds));
  }, [cards, deck, normalizedCount]);

  useEffect(() => {
    if (deck.length === 0) {
      setCards([]);
      return;
    }
    setCards(pickUnique(deck, normalizedCount, []));
  }, [deck, normalizedCount]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.code === "Enter") {
        event.preventDefault();
        handleNext();
      }
      if (event.code === "Space" && progressMode === "auto") {
        event.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleNext, progressMode]);

  useEffect(() => {
    if (progressMode !== "auto" || isPaused || deck.length === 0) return;
    const intervalMs = Math.max(2, Number(intervalSec) || 2) * 1000;
    const timer = setInterval(() => handleNext(), intervalMs);
    return () => clearInterval(timer);
  }, [progressMode, intervalSec, isPaused, deck.length, handleNext]);

  useEffect(() => {
    if (progressMode === "manual") setIsPaused(false);
  }, [progressMode]);

  const toggleQuality = (key, checked) => {
    setQualities((prev) => {
      if (checked) return [...new Set([...prev, key])];
      return prev.filter((item) => item !== key);
    });
  };

  const handleFieldChange = (field, value) => {
    if (field === "cardsPerView") setCardsPerView(value);
    if (field === "progressMode") setProgressMode(value);
    if (field === "intervalSec") setIntervalSec(value);
  };

  return (
    <div className="app">
      <TopBar />

      <ChordSettingsPanel
        locale={locale}
        qualities={qualities}
        cardsPerView={cardsPerView}
        progressMode={progressMode}
        intervalSec={intervalSec}
        onToggleQuality={toggleQuality}
        onFieldChange={handleFieldChange}
        qualityOptions={QUALITIES}
        isAuto={progressMode === "auto"}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused((prev) => !prev)}
        onReset={resetDefaults}
      />

      <section className="cards" aria-live="polite">
        {deck.length === 0 ? (
          <Card className="card">
            <CardContent className="meta py-10 text-center text-sm">
              {t(locale, "selectChordType")}
            </CardContent>
          </Card>
        ) : (
          cards.map((card) => (
            <Card className="card" key={card.id}>
              <CardHeader className="flex items-center">
                <Label className="string-pill">{t(locale, "chordCardLabel")}</Label>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-3 pb-8">
                <div className="notes">
                  <div className="note">{card.label}</div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </section>

      <Controls locale={locale} onNext={handleNext} />
    </div>
  );
}
