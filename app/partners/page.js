"use client";

import { useMemo, useState } from "react";
import TopBar from "@/components/TopBar.jsx";
import { t } from "@/lib/i18n.js";
import { useAppStore } from "@/app/providers.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { Textarea } from "@/components/ui/textarea.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Separator } from "@/components/ui/separator.jsx";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog.jsx";

export default function PartnersPage() {
  const { locale } = useAppStore();
  const [name, setName] = useState("");
  const [channel, setChannel] = useState("");
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const subject = useMemo(() => `[Video Partnership] Guitar Practice Hub`, []);
  const body = useMemo(() => {
    return [
      `Name: ${name || "-"}`,
      `Channel: ${channel || "-"}`,
      `Email: ${email || "-"}`,
      `Link: ${link || "-"}`,
      `Notes: ${notes || "-"}`,
    ].join("\n");
  }, [name, channel, email, link, notes]);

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
          <h2 className="text-2xl font-semibold">{t(locale, "videoPartnerTitle")}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{t(locale, "videoPartnerSubtitle")}</p>
        </div>
        <Separator className="my-6" />

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "videoPartnerFormTitle")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t(locale, "videoPartnerName")}
              />
              <Input
                value={channel}
                onChange={(event) => setChannel(event.target.value)}
                placeholder={t(locale, "videoPartnerChannel")}
              />
              <Input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t(locale, "videoPartnerEmail")}
              />
              <Input
                value={link}
                onChange={(event) => setLink(event.target.value)}
                placeholder={t(locale, "videoPartnerLink")}
              />
              <Textarea
                rows={6}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder={t(locale, "videoPartnerNotes")}
              />
            </CardContent>
          </Card>

          <Card className="border-border/60 bg-white/80 dark:bg-slate-950/70">
            <CardHeader>
              <CardTitle className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {t(locale, "videoPartnerPreview")}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <div className="rounded-xl border border-border/60 bg-background/80 p-4 whitespace-pre-wrap">
                {body}
              </div>
              <div className="rounded-xl border border-border/60 bg-background/80 p-4 text-sm">
                <div className="text-xs font-semibold uppercase text-muted-foreground">
                  {t(locale, "videoPartnerPerksTitle")}
                </div>
                <ul className="mt-2 space-y-2">
                  <li>{t(locale, "videoPartnerPerk1")}</li>
                  <li>{t(locale, "videoPartnerPerk2")}</li>
                  <li>{t(locale, "videoPartnerPerk3")}</li>
                </ul>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setPreviewOpen(true)}
                >
                  {t(locale, "videoPartnerPreviewCta")}
                </Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleSend}>{t(locale, "videoPartnerSend")}</Button>
                <Button variant="outline" onClick={handleCopy}>
                  {copied ? t(locale, "copied") : t(locale, "feedbackCopy")}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">{t(locale, "feedbackHint")}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t(locale, "videoPartnerPreviewTitle")}</DialogTitle>
          </DialogHeader>
          <div className="rounded-lg border border-border/60 bg-background/80 p-3">
            <div className="relative overflow-hidden rounded-md border border-border/60 bg-muted">
              <div className="aspect-video w-full bg-gradient-to-br from-orange-100 to-amber-200 dark:from-slate-800 dark:to-slate-700" />
              <div className="absolute left-3 top-3 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-white">
                Sponsored
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 text-sm">
              <span className="font-medium">{t(locale, "videoPartnerPreviewCardTitle")}</span>
              <span className="text-xs text-muted-foreground">YouTube</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
