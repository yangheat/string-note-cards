"use client";

import { t } from "@/lib/i18n.js";
import { Badge } from "@/components/ui/badge.jsx";
import { Card, CardContent, CardHeader } from "@/components/ui/card.jsx";

export default function CardGrid({ locale, cards, hasStrings }) {
  if (!hasStrings) {
    return (
      <section className="cards">
        <Card className="card">
          <CardContent className="meta py-10 text-center text-sm">{t(locale, "selectString")}</CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="cards" aria-live="polite">
      {cards.map((card, index) => (
        <Card className="card" key={`${card.stringNumber}-${card.startFret}-${index}`}>
          <CardHeader className="flex items-center">
            <Badge variant="secondary">
              {card.stringNumber === 6 ? t(locale, "string6") : t(locale, "string5")}
            </Badge>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-3 pb-8">
            <div className="notes">
              <div className="note">{card.startNote}</div>
            </div>
            <div className="frets">
              {t(locale, "fret")} {card.startFret}
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
