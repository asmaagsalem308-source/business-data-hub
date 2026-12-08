import { Check, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { brand, packages } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="packages" className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl text-foreground sm:text-4xl">أسعار بسيطة… ومفيش اشتراك</h2>
        <p className="mt-3 text-base leading-8 text-muted-foreground">
          بتدفع مرة واحدة على الملف اللي محتاجه. وكل باقة فيها عيّنة قبل الدفع.
        </p>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={cn(
              "flex flex-col rounded-2xl border bg-card p-6",
              pkg.featured
                ? "border-primary shadow-[0_24px_60px_-32px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
                : "border-border",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-lg font-extrabold text-card-foreground">
                {pkg.name}
              </p>
              <span
                className={cn(
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                  pkg.featured
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground",
                )}
              >
                {pkg.note}
              </span>
            </div>

            <p className="mt-5 flex items-end gap-1.5">
              <span className="font-display text-4xl font-extrabold tabular-nums text-foreground">
                {pkg.price}
              </span>
              <span className="pb-1.5 text-sm font-medium text-muted-foreground">ج.م</span>
            </p>
            <p className="mt-1 text-sm font-medium text-primary">{pkg.records}</p>

            <ul className="mt-5 flex-1 space-y-2.5">
              {pkg.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2 text-sm leading-6 text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-primary" />
                  {perk}
                </li>
              ))}
            </ul>

            <Button
              asChild
              className="mt-6 gap-2 rounded-full"
              variant={pkg.featured ? "default" : "outline"}
            >
              <a href={brand.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle />
                اطلب الباقة
              </a>
            </Button>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        محتاج عدد أكبر أو أكتر من قطاع؟ كلّمنا ونظبّملك عرض مناسب.
      </p>
    </section>
  );
}
