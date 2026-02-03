"use client";

import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";
import { Separator } from "@/components/ui/separator.jsx";

export default function SettingsPage() {
  const { locale, theme, setTheme, setLocale, resetAll } = useAppStore();

  return (
    <div className="app">
      <TopBar />

      <section className="rounded-2xl border border-border/60 bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-950/70">
        <h2 className="text-2xl font-semibold">{t(locale, "menuSettings")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {locale === "ko"
            ? "앱 전반의 환경을 설정합니다."
            : "Configure the app-wide preferences."}
        </p>
        <Separator className="my-6" />

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "settingsAppearance")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-foreground">{t(locale, "themeLabel")}</span>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">{t(locale, "themeLight")}</SelectItem>
                    <SelectItem value="dark">{t(locale, "themeDark")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-semibold text-foreground">{t(locale, "languageLabel")}</span>
                <Select value={locale} onValueChange={setLocale}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ko">한국어</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "settingsData")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>{t(locale, "storageInfo")}</p>
              <Button variant="destructive" onClick={resetAll}>
                {t(locale, "resetAll")}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
