"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import SettingsPanel from "@/components/SettingsPanel.jsx";
import CardGrid from "@/components/CardGrid.jsx";
import Controls from "@/components/Controls.jsx";
import { buildUniqueCards, normalizeSettings } from "@/lib/notes.js";
import { useAppStore } from "@/app/providers.jsx";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardHeader } from "@/components/ui/card.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { t } from "@/lib/i18n.js";

export default function StringNoteCardsPage() {
  const { settings, locale, setSettings } = useAppStore();
  const [cards, setCards] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [explainOpen, setExplainOpen] = useState(false);

  const normalized = useMemo(() => normalizeSettings(settings), [settings]);
  const hasStrings = normalized.strings.length > 0;

  const handleNext = useCallback(() => {
    if (!hasStrings) return;
    setCards(buildUniqueCards(normalized));
  }, [hasStrings, normalized]);

  useEffect(() => {
    if (!hasStrings) {
      setCards([]);
      return;
    }
    setCards(buildUniqueCards(normalized));
  }, [hasStrings, normalized]);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.code === "Enter") {
        event.preventDefault();
        handleNext();
      }
      if (event.code === "Space" && settings.progressMode === "auto") {
        event.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleNext, settings.progressMode]);

  useEffect(() => {
    if (settings.progressMode !== "auto" || isPaused || !hasStrings) return;
    const intervalMs = Math.max(2, Number(settings.intervalSec) || 2) * 1000;
    const timer = setInterval(() => {
      handleNext();
    }, intervalMs);
    return () => clearInterval(timer);
  }, [settings.progressMode, settings.intervalSec, isPaused, hasStrings, handleNext]);

  useEffect(() => {
    if (settings.progressMode === "manual") {
      setIsPaused(false);
    }
  }, [settings.progressMode]);

  const handleFieldChange = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleStringToggle = (stringNumber, checked) => {
    setSettings((prev) => ({
      ...prev,
      strings: { ...prev.strings, [stringNumber]: checked },
    }));
  };

  const handleTogglePause = () => {
    setIsPaused((prev) => !prev);
  };

  return (
    <div className="app">
      <TopBar />

      <SettingsPanel
        locale={locale}
        settings={settings}
        onFieldChange={handleFieldChange}
        onStringToggle={handleStringToggle}
        isAuto={settings.progressMode === "auto"}
        isPaused={isPaused}
        onTogglePause={handleTogglePause}
        onReset={() =>
          setSettings((prev) => ({
            ...prev,
            strings: { 6: true, 5: true },
            cardsPerView: 3,
            notationModes: ["natural", "sharp", "flat"],
            progressMode: "manual",
            intervalSec: 4,
          }))
        }
        onExplain={() => setExplainOpen(true)}
      />

      <div className="flex justify-end" />

      <CardGrid locale={locale} cards={cards} hasStrings={hasStrings} />

      <Controls locale={locale} onNext={handleNext} />

      <Dialog open={shortcutsOpen} onOpenChange={setShortcutsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t(locale, "shortcutsTitle")}</DialogTitle>
            <DialogDescription>
              {locale === "ko"
                ? "String Note Cards 전용 단축키입니다."
                : "Shortcuts for String Note Cards."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div>{t(locale, "shortcutsNext")}</div>
            <div>{t(locale, "shortcutsAuto")}</div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={explainOpen} onOpenChange={setExplainOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t(locale, "cardExplainTitle")}</DialogTitle>
            <DialogDescription>{t(locale, "cardExplainSubtitle")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="card">
              <CardHeader className="flex items-center">
                <Badge variant="secondary">{t(locale, "string6")}</Badge>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-3 pb-8">
                <div className="notes">
                  <div className="note">E</div>
                </div>
                <div className="frets">
                  {t(locale, "fret")} 3
                </div>
              </CardContent>
            </Card>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>{t(locale, "cardExplainBody")}</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>{t(locale, "cardExplainLine1")}</li>
                <li>{t(locale, "cardExplainLine2")}</li>
                <li>{t(locale, "cardExplainLine3")}</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
