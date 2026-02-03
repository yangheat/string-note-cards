"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import {
  KEY_OPTIONS,
  SCALE_DEFINITIONS,
  getScaleFormula,
  getScaleNotes,
  getScaleDegrees,
  getRootFret,
  getFretboardPoints,
} from "@/lib/scales.js";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";
import { Separator } from "@/components/ui/separator.jsx";

const STORAGE_KEY = "scale-preferences";
const CHROMATIC_NOTES_SHARP = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const CHROMATIC_NOTES_FLAT = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const CHROMATIC_DEGREES = ["1", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"];

const loadPreferences = () => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
};

export default function PentatonicPage() {
  const { locale } = useAppStore();
  const [root, setRoot] = useState("A");
  const [scaleKey, setScaleKey] = useState("minor-pentatonic");
  const [displayMode, setDisplayMode] = useState("dots");
  const [rootMode] = useState("all");

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ root, scaleKey, displayMode })
    );
  }, [root, scaleKey, displayMode]);

  useEffect(() => {
    const stored = loadPreferences();
    if (!stored) return;
    if (stored.root) setRoot(stored.root);
    if (stored.scaleKey) setScaleKey(stored.scaleKey);
    if (stored.displayMode) setDisplayMode(stored.displayMode);
  }, []);

  const notes = useMemo(() => getScaleNotes(root, scaleKey), [root, scaleKey]);
  const degrees = useMemo(() => getScaleDegrees(scaleKey), [scaleKey]);
  const degreeMap = useMemo(() => {
    const map = new Map();
    notes.forEach((note, index) => {
      map.set(note, degrees[index] || "");
    });
    return map;
  }, [notes, degrees]);
  const formula = useMemo(() => getScaleFormula(scaleKey), [scaleKey]);
  const videoTips = useMemo(
    () => [
      {
        id: "content-1",
        title: locale === "ko" ? "메이저 펜타토닉 스케일 연습" : "Major pentatonic practice",
        url: "https://www.youtube.com/watch?v=WKLHjpgwwzg",
        thumbnail: "https://img.youtube.com/vi/WKLHjpgwwzg/hqdefault.jpg",
        sponsored: true,
        source: "YouTube",
        type: "video",
      },
      {
        id: "content-2",
        title: locale === "ko" ? "기타 스케일 워크북" : "Guitar scale workbook",
        url: "https://m.yes24.com/goods/detail/172506508",
        thumbnail: "https://image.yes24.com/goods/172506508/XL",
        sponsored: false,
        source: "YES24",
        type: "book",
      },
      {
        id: "content-3",
        title: locale === "ko" ? "추천 콘텐츠 슬롯" : "Content slot",
        url: "/partners",
        thumbnail: null,
        sponsored: false,
        source: "Open",
        type: "open",
      },
    ],
    [locale]
  );
  const contentScrollRef = useRef(null);
  const scrollContent = (direction) => {
    const container = contentScrollRef.current;
    if (!container) return;
    const shift = container.clientWidth * 0.9;
    container.scrollBy({ left: direction * shift, behavior: "smooth" });
  };
  const chromaticDegreeMap = useMemo(() => {
    const palette = root.includes("b") ? CHROMATIC_NOTES_FLAT : CHROMATIC_NOTES_SHARP;
    const rootIndex = palette.indexOf(root);
    const map = new Map();
    if (rootIndex < 0) return map;
    palette.forEach((note, index) => {
      const degree = CHROMATIC_DEGREES[(index - rootIndex + 12) % 12];
      map.set(note, degree);
    });
    return map;
  }, [root]);
  const points = useMemo(
    () =>
      getFretboardPoints({
        root,
        scaleKey,
        maxFret: 16,
      }),
    [root, scaleKey]
  );
  const filteredPoints = useMemo(() => points, [points]);

  return (
    <div className="app">
      <TopBar />

      <section className="rounded-2xl border border-border/60 bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-950/70">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">{t(locale, "menuPentatonic")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t(locale, "pentatonicIntro")}</p>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                {t(locale, "scaleKey")}
              </span>
              <Select value={root} onValueChange={setRoot}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {KEY_OPTIONS.map((key) => (
                    <SelectItem key={key} value={key}>
                      {key}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                {t(locale, "scaleSelect")}
              </span>
              <Select value={scaleKey} onValueChange={setScaleKey}>
                <SelectTrigger className="w-[220px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(SCALE_DEFINITIONS).map(([key, value]) => (
                    <SelectItem key={key} value={key}>
                      {value.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                {t(locale, "scaleDisplay")}
              </span>
              <Select value={displayMode} onValueChange={setDisplayMode}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dots">{t(locale, "displayDots")}</SelectItem>
                  <SelectItem value="notes">{t(locale, "displayNotes")}</SelectItem>
                  <SelectItem value="degrees">{t(locale, "displayDegrees")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <Separator className="my-6" />

        <div className="grid gap-4">
          <div className="orientation-hint">{t(locale, "rotateHint")}</div>
          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "fretboardMode")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="fretboard">
                <div className="fretboard-ruler">
                  {Array.from({ length: 16 }, (_, index) => {
                    const fret = index + 1;
                    const left = ((fret - 0.5) / 16) * 100;
                    return (
                      <div
                        key={`fret-number-${fret}`}
                        className="fret-number-top"
                        style={{ left: `${left}%` }}
                      >
                        {fret}
                      </div>
                    );
                  })}
                </div>

                <div className="fretboard-nut" />
                <div className="fretboard-inner">
                  {[1, 2, 3, 4, 5, 6].map((stringNumber) => {
                    const top = 8 + ((stringNumber - 1) / 5) * 84;
                    return (
                      <div
                        key={`string-${stringNumber}`}
                        className="string-line"
                        style={{ top: `${top}%` }}
                      />
                    );
                  })}

                  {filteredPoints
                    .filter((point) => point.fret > 0)
                    .map((point) => {
                      const totalCells = 16;
                      const leftBase = ((point.fret - 0.5) / totalCells) * 100;
                      const top = 8 + ((point.stringNumber - 1) / 5) * 84;
                      const label =
                        displayMode === "notes"
                          ? point.note
                          : displayMode === "degrees"
                            ? point.degree
                            : "";
                      return (
                        <div
                          key={`${point.stringNumber}-${point.fret}-${point.note}`}
                          className={`fret-dot${point.isRoot ? " is-root" : ""}`}
                          style={{
                            left: `${leftBase}%`,
                            top: `${top}%`,
                          }}
                        >
                          {label && <span>{label}</span>}
                        </div>
                      );
                    })}
                </div>

                <div className="fretboard-overlay">
                  {[1, 2, 3, 4, 5, 6].map((stringNumber) => {
                    const openNotes = {
                      1: "E",
                      2: "B",
                      3: "G",
                      4: "D",
                      5: "A",
                      6: "E",
                    };
                    const note = openNotes[stringNumber];
                    const isInScale = notes.includes(note);
                    const isRoot = note === root;
                    const totalCells = 16;
                    const openLeft = ((0 - 0.5) / totalCells) * 100;
                    const label =
                      displayMode === "notes"
                        ? note
                        : displayMode === "degrees"
                          ? degreeMap.get(note) || chromaticDegreeMap.get(note) || "-"
                          : "";
                    return (
                      <div
                        key={`open-${stringNumber}`}
                        className={`open-note${isInScale ? " is-scale" : ""}${
                          isInScale && isRoot ? " is-root" : ""
                        }`}
                        style={{
                          top: `${8 + ((stringNumber - 1) / 5) * 84}%`,
                          left: `${openLeft}%`,
                        }}
                      >
                        {label}
                      </div>
                    );
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
              <CardHeader>
                <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                  {t(locale, "scaleFormula")}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">{formula}</CardContent>
            </Card>

            <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
              <CardHeader>
                <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                  {t(locale, "scaleNotes")}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {notes.map((note) => (
                  <Badge key={note} variant="secondary" className="px-3 py-1 text-base">
                    {note}
                  </Badge>
                ))}
              </CardContent>
            </Card>

          </div>

          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "practiceTips")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  {locale === "ko"
                    ? "루트 음을 기준으로 5개의 패턴을 연결해 이동하며 연습하세요."
                    : "Connect the five pentatonic boxes starting from the root and move across the neck."}
                </li>
                <li>
                  {locale === "ko"
                    ? "한 박자에 한 음씩, 그리고 셔플/싱코페이션 리듬으로 변형해 보세요."
                    : "Practice quarter notes first, then add shuffle or syncopated rhythms."}
                </li>
                <li>
                  {locale === "ko"
                    ? "리듬과 위치가 익숙해지면 슬라이드/해머링을 추가하세요."
                    : "Once you are comfortable, add slides and hammer-ons for expression."}
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                    {t(locale, "contentTips")}
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition hover:border-primary/60 hover:bg-primary/10"
                    onClick={() => scrollContent(-1)}
                    aria-label={locale === "ko" ? "왼쪽으로 이동" : "Scroll left"}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-background/80 text-foreground transition hover:border-primary/60 hover:bg-primary/10"
                    onClick={() => scrollContent(1)}
                    aria-label={locale === "ko" ? "오른쪽으로 이동" : "Scroll right"}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="content-carousel-wrap">
                <div className="content-carousel" ref={contentScrollRef}>
                <div className="content-card content-card-cta">
                  <div className="content-card-media">
                    <div className="content-card-media-label">{t(locale, "videoRecruitCta")}</div>
                  </div>
                </div>
                {videoTips.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target={item.url.startsWith("http") ? "_blank" : undefined}
                    rel={item.url.startsWith("http") ? "noreferrer" : undefined}
                    className="content-card"
                  >
                    <div className="content-card-media">
                      {item.sponsored && (
                        <div className="content-card-badge">Sponsored</div>
                      )}
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className={`content-card-thumb${item.type === "book" ? " is-book" : ""}`}
                          loading="lazy"
                        />
                      ) : (
                        <div className="content-card-media-label">{item.source}</div>
                      )}
                    </div>
                    <div className="content-card-body" />
                  </a>
                ))}
                </div>
              </div>
            </CardContent>
          </Card>

        </div>

      </section>
    </div>
  );
}
