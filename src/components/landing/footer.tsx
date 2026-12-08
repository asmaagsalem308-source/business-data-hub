import { Mail, Send } from "lucide-react";

import { brand } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:text-right">
        <div>
          <p className="font-display text-base font-extrabold text-foreground">{brand.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{brand.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
          <a
            href={brand.telegramHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Send className="size-3.5" />
            <span dir="ltr" className="tabular-nums">
              {brand.telegramDisplay}
            </span>
          </a>
          <a
            href={`mailto:${brand.email}`}
            className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="size-3.5" />
            <span dir="ltr">{brand.email}</span>
          </a>
        </div>
      </div>
      <p className="border-t border-border/70 px-5 py-4 text-center text-xs text-muted-foreground">
        كل البيانات من مصادر متاحة للجمهور — {brand.name} © 2026
      </p>
    </footer>
  );
}
