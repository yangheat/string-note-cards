"use client";

import { t } from "@/lib/i18n.js";
import { Button } from "@/components/ui/button.jsx";

export default function Controls({ locale, onNext }) {
  return (
    <footer className="controls">
      <Button
        size="lg"
        className="w-full max-w-[320px]"
        onClick={onNext}
        aria-label={t(locale, "next")}
      >
        {t(locale, "next")}
      </Button>
    </footer>
  );
}
