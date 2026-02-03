"use client";

import { Pause, Play } from "lucide-react";
import { t } from "@/lib/i18n.js";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";
import { Button } from "@/components/ui/button.jsx";

const numberFallback = (value, fallback) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export default function ChordSettingsPanel({
  locale,
  qualities,
  cardsPerView,
  progressMode,
  intervalSec,
  onToggleQuality,
  onFieldChange,
  qualityOptions,
  isAuto,
  isPaused,
  onTogglePause,
  onReset,
}) {
  return (
    <Card className="border-border/60 bg-white/80 shadow-lg backdrop-blur dark:bg-slate-950/70">
      <CardContent className="grid gap-5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="setting-group sm:col-span-2 lg:col-span-3">
          <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-white/60 p-3 shadow-sm dark:bg-slate-950/60">
            <Label className="label">{t(locale, "chordQualities")}</Label>
            <div className="row flex-wrap">
            {qualityOptions.map((quality) => {
              const active = qualities.includes(quality.key);
              return (
                <Button
                  key={quality.key}
                  type="button"
                  size="sm"
                  variant={active ? "default" : "outline"}
                  onClick={() => {
                    if (active && qualities.length <= 1) return;
                    onToggleQuality(quality.key, !active);
                  }}
                >
                  {quality.label}
                </Button>
              );
            })}
            </div>
          </div>
        </div>

        <div className="setting-group sm:col-span-2 lg:col-span-3">
          <div className="row flex-wrap">
            <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-white/60 p-3 shadow-sm dark:bg-slate-950/60">
              <Label className="label" htmlFor="chordCardsPerView">
                {t(locale, "cardsPerView")}
              </Label>
              <Select
                value={`${numberFallback(cardsPerView, 3)}`}
                onValueChange={(value) => onFieldChange("cardsPerView", Number(value))}
              >
                <SelectTrigger id="chordCardsPerView" className="min-w-[120px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6].map((value) => (
                    <SelectItem key={value} value={`${value}`}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-white/60 p-3 shadow-sm dark:bg-slate-950/60">
              <Label className="label">{t(locale, "progress")}</Label>
              <div className="row">
                <Select value={progressMode} onValueChange={(value) => onFieldChange("progressMode", value)}>
                  <SelectTrigger className="min-w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manual">{t(locale, "manual")}</SelectItem>
                    <SelectItem value="auto">{t(locale, "auto")}</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  min="2"
                  max="30"
                  value={intervalSec}
                  onChange={(event) =>
                    onFieldChange("intervalSec", numberFallback(event.target.value, 3))
                  }
                  className="w-20"
                />
                <span className="unit">{t(locale, "intervalSec")}</span>
                <Button
                  type="button"
                  variant="secondary"
                  className="h-10 w-10"
                  onClick={onTogglePause}
                  disabled={!isAuto}
                  aria-label={isPaused ? t(locale, "resume") : t(locale, "pause")}
                  title={isAuto ? t(locale, "pause") : t(locale, "auto")}
                >
                  {isPaused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div className="setting-group sm:col-span-2 lg:col-span-3">
          <div className="flex justify-end">
            <Button variant="outline" onClick={onReset}>
              {t(locale, "reset")}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
