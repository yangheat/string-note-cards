"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Separator } from "@/components/ui/separator.jsx";

const STORAGE_KEY = "metronome-preferences";

const loadPreferences = () => {
  if (typeof window === "undefined") {
    return {
      bpm: 80,
      beatsPerBar: 4,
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

export default function MetronomePage() {
  const { locale } = useAppStore();
  const [initial] = useState(
    () =>
      loadPreferences() || {
        bpm: 80,
        beatsPerBar: 4,
      }
  );
  const [bpm, setBpm] = useState(initial.bpm);
  const [beatsPerBar, setBeatsPerBar] = useState(initial.beatsPerBar);
  const [isPlaying, setIsPlaying] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);
  const timerRef = useRef(null);
  const beatRef = useRef(0);
  const audioRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ bpm, beatsPerBar }));
  }, [bpm, beatsPerBar]);

  const playClick = (accent) => {
    if (typeof window === "undefined") return;
    if (!audioRef.current) {
      audioRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const context = audioRef.current;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = accent ? 1000 : 750;
    gain.gain.value = accent ? 0.25 : 0.18;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.08);
  };

  const tick = () => {
    const nextBeat = (beatRef.current + 1) % beatsPerBar;
    beatRef.current = nextBeat;
    setBeatIndex(nextBeat);
    playClick(nextBeat === 0);
  };

  const start = () => {
    if (isPlaying) return;
    beatRef.current = 0;
    setBeatIndex(0);
    playClick(true);
    const intervalMs = (60 * 1000) / clamp(Number(bpm) || 80, 30, 240);
    timerRef.current = window.setInterval(tick, intervalMs);
    setIsPlaying(true);
  };

  const stop = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
    setBeatIndex(0);
    beatRef.current = 0;
  };

  useEffect(() => {
    if (!isPlaying) return undefined;
    stop();
    start();
    return () => {};
  }, [bpm, beatsPerBar]);

  useEffect(() => () => stop(), []);

  const beatLabels = useMemo(
    () =>
      Array.from({ length: beatsPerBar }, (_, index) => ({
        value: index + 1,
        active: index === beatIndex,
      })),
    [beatsPerBar, beatIndex]
  );

  return (
    <div className="app">
      <TopBar />

      <section className="rounded-2xl border border-border/60 bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-950/70">
        <div>
          <h2 className="text-2xl font-semibold">{t(locale, "metronomeTitle")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t(locale, "metronomeSubtitle")}</p>
        </div>
        <Separator className="my-6" />

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "metronomeBpm")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                type="number"
                min="30"
                max="240"
                value={bpm}
                onChange={(event) => setBpm(clamp(Number(event.target.value) || 80, 30, 240))}
              />
              <div className="text-3xl font-semibold">{bpm} BPM</div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "metronomeBeats")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Select value={`${beatsPerBar}`} onValueChange={(value) => setBeatsPerBar(Number(value))}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[2, 3, 4, 5, 6, 7, 8].map((value) => (
                    <SelectItem key={value} value={`${value}`}>
                      {value}/4
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex items-center gap-2">
                {beatLabels.map((beat) => (
                  <div
                    key={beat.value}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold ${
                      beat.active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border/60 text-muted-foreground"
                    }`}
                  >
                    {beat.value}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Button size="lg" onClick={isPlaying ? stop : start}>
            {isPlaying ? t(locale, "metronomeStop") : t(locale, "metronomeStart")}
          </Button>
          <div className="text-sm text-muted-foreground">
            {t(locale, "metronomeBeatLabel")} {beatIndex + 1}
          </div>
        </div>
      </section>
    </div>
  );
}
