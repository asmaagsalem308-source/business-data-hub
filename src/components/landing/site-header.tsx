import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { brand } from "@/lib/brand";

const navLinks = [
  { href: "#fields", label: "اللي هيوصلك" },
  { href: "#how", label: "إزاي نشتغل" },
  { href: "#packages", label: "الباقات" },
  { href: "#faq", label: "أسئلة" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
            <span className="grid grid-cols-2 gap-[3px]">
              <span className="size-1.5 rounded-full bg-current" />
              <span className="size-1.5 rounded-full bg-current/50" />
              <span className="size-1.5 rounded-full bg-current/50" />
              <span className="size-1.5 rounded-full bg-current" />
            </span>
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-foreground">
            {brand.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button asChild className="gap-2 rounded-full px-4 sm:px-5">
          <a href={brand.telegramHref} target="_blank" rel="noreferrer">
            <Send />
            <span dir="ltr" className="font-medium tabular-nums">
              {brand.telegramDisplay}
            </span>
          </a>
        </Button>
      </div>
    </header>
  );
}
