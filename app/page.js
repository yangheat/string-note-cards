"use client";

import Link from "next/link";
import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";

export default function HomePage() {
  const { locale } = useAppStore();

  const modules = [
    {
      title: t(locale, "moduleCardsTitle"),
      description: t(locale, "moduleCardsDesc"),
      href: "/string-note-cards",
    },
    {
      title: t(locale, "moduleChordTitle"),
      description: t(locale, "moduleChordDesc"),
      href: "/chord-cards",
    },
    {
      title: t(locale, "modulePentatonicTitle"),
      description: t(locale, "modulePentatonicDesc"),
      href: "/pentatonic",
    },
    {
      title: t(locale, "moduleMetronomeTitle"),
      description: t(locale, "moduleMetronomeDesc"),
      href: "/metronome",
    },
  ];

  return (
    <div className="app">
      <TopBar />

      <section className="rounded-2xl border border-border/60 bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-950/70">
        <h1 className="text-3xl font-semibold">{t(locale, "homeTitle")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t(locale, "homeSubtitle")}</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {modules.map((module) => (
            <Card key={module.title} className="border-border/60 bg-white/80 dark:bg-slate-950/70">
              <CardHeader>
                <CardTitle className="text-xl">{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link href={module.href}>{t(locale, "openModule")}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
