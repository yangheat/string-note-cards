"use client";

import { useMemo, useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Separator } from "@/components/ui/separator.jsx";

export default function FeedbackPage() {
  const { locale } = useAppStore();
  const [type, setType] = useState("bug");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const subject = useMemo(
    () => `[${type === "bug" ? "Bug" : "Feature"}] Guitar Practice Hub`,
    [type]
  );
  const body = useMemo(
    () =>
      `${type === "bug" ? "Bug report" : "Feature request"}\n\n${message || ""}`.trim(),
    [type, message]
  );

  const handleSend = () => {
    const mailto = `mailto:dev@example.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      setCopied(false);
    }
  };

  return (
    <div className="app">
      <TopBar />

      <section className="rounded-2xl border border-border/60 bg-white/80 p-8 shadow-lg backdrop-blur dark:bg-slate-950/70">
        <div>
          <h2 className="text-2xl font-semibold">{t(locale, "feedbackTitle")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t(locale, "feedbackSubtitle")}</p>
        </div>
        <Separator className="my-6" />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "feedbackType")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bug">{t(locale, "feedbackBug")}</SelectItem>
                  <SelectItem value="feature">{t(locale, "feedbackFeature")}</SelectItem>
                </SelectContent>
              </Select>

              <div>
                <div className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                  {t(locale, "feedbackMessage")}
                </div>
                <Textarea
                  rows={8}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={locale === "ko" ? "상세 내용을 입력해주세요." : "Describe the issue or feature."}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-xl border border-border/60 bg-background/80 p-4">
                <div className="text-xs font-semibold uppercase text-muted-foreground">Subject</div>
                <div className="mt-1 text-sm font-medium text-foreground">{subject}</div>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/80 p-4 whitespace-pre-wrap">
                {body || (locale === "ko" ? "내용을 입력하세요." : "Enter your message.")}
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleSend}>{t(locale, "feedbackSend")}</Button>
                <Button variant="outline" onClick={handleCopy}>
                  {copied ? t(locale, "copied") : t(locale, "feedbackCopy")}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">{t(locale, "feedbackHint")}</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
