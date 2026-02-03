"use client";

import { t } from "@/lib/i18n.js";
import { Card, CardContent } from "@/components/ui/card.jsx";
import { Pause, Play } from "lucide-react";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";
import { Button } from "@/components/ui/button.jsx";

const numberFallback = (value, fallback) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export default function SettingsPanel({
  locale,
  settings,
  onFieldChange,
  onStringToggle,
  isAuto,
  isPaused,
  onTogglePause,
  onReset,
  onExplain,
}) {
  return (
    <Card className="border-border/60 bg-white/80 shadow-lg backdrop-blur dark:bg-slate-950/70">
      <CardContent className="grid gap-5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="setting-group sm:col-span-2 lg:col-span-3">
          <div className="row flex-wrap">
            <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-white/60 p-3 shadow-sm dark:bg-slate-950/60">
              <Label className="label">{t(locale, "strings")}</Label>
              <div className="row flex-wrap">
                <Button
                  type="button"
                  size="sm"
                  variant={settings.strings[6] ? "default" : "outline"}
                  onClick={() => onStringToggle(6, !settings.strings[6])}
                >
                  {t(locale, "string6")}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={settings.strings[5] ? "default" : "outline"}
                  onClick={() => onStringToggle(5, !settings.strings[5])}
                >
                  {t(locale, "string5")}
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-white/60 p-3 shadow-sm dark:bg-slate-950/60">
              <Label className="label">{t(locale, "notationMode")}</Label>
              <div className="row flex-wrap">
                {[
                  { key: "natural", label: t(locale, "notationNatural") },
                  { key: "sharp", label: t(locale, "notationSharp") },
                  { key: "flat", label: t(locale, "notationFlat") },
                ].map((mode) => {
                  const active = (settings.notationModes || []).includes(mode.key);
                  return (
                    <Button
                      key={mode.key}
                      type="button"
                      variant={active ? "default" : "outline"}
                      size="sm"
                      onClick={() => {
                        const current = new Set(settings.notationModes || []);
                        if (active && current.size > 1) {
                          current.delete(mode.key);
                        } else {
                          current.add(mode.key);
                        }
                        onFieldChange("notationModes", Array.from(current));
                      }}
                    >
                      {mode.label}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="setting-group sm:col-span-2 lg:col-span-3">
          <div className="row flex-wrap">
            <div className="flex flex-col gap-2 rounded-lg border border-border/60 bg-white/60 p-3 shadow-sm dark:bg-slate-950/60">
              <Label className="label" htmlFor="cardsPerView">
                {t(locale, "cardsPerView")}
              </Label>
              <Select
                value={`${numberFallback(settings.cardsPerView, 3)}`}
                onValueChange={(value) => onFieldChange("cardsPerView", Number(value))}
              >
                <SelectTrigger id="cardsPerView" className="min-w-[120px]">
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
                <Select
                  value={settings.progressMode}
                  onValueChange={(value) => onFieldChange("progressMode", value)}
                >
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
                  value={settings.intervalSec}
                  onChange={(event) =>
                    onFieldChange("intervalSec", numberFallback(event.target.value, 4))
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
          <div className="flex flex-wrap items-center justify-end gap-3">
            <div className="text-xs text-muted-foreground">
              {t(locale, "shortcutsNext")} · {t(locale, "shortcutsAuto")}
            </div>
            {onExplain && (
              <Button variant="outline" onClick={onExplain}>
                {t(locale, "cardExplainCta")}
              </Button>
            )}
            <Button variant="outline" onClick={onReset}>
              {t(locale, "reset")}
            </Button>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
