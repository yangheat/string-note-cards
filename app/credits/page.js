"use client";

import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";

export default function CreditsPage() {
  const { locale } = useAppStore();

  return (
    <div className="app">
      <TopBar />

      <section className="rounded-2xl border border-border/60 bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-950/70">
        <h2 className="text-2xl font-semibold">{t(locale, "creditsTitle")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t(locale, "creditsBody")}</p>

        <div className="mt-6 grid gap-4">
          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "creditsTitle")}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {locale === "ko"
                ? "프로젝트 기획 및 디자인: Guitar Practice Hub 팀"
                : "Product & design: Guitar Practice Hub team"}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
