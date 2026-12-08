import { BadgeCheck, Globe, Mail, MapPin, Phone, Share2, User, Building2 } from "lucide-react";

import { brand } from "@/lib/brand";

const rows = [
  { icon: MapPin, label: "العنوان", value: "مدينة نصر، القاهرة" },
  { icon: Phone, label: "رقم الهاتف", value: "0106 555 0198", ltr: true },
  { icon: Mail, label: "البريد الإلكتروني", value: "info@nilefinishing.eg", ltr: true },
  { icon: Globe, label: "الموقع الإلكتروني", value: "nilefinishing.eg", ltr: true },
  { icon: User, label: "المسؤول", value: "أ. كريم — مدير المبيعات" },
];

export function RecordCard() {
  return (
    <div className="relative">
      <div className="absolute inset-x-5 -top-4 h-full rounded-2xl border border-border/70 bg-card/60" />
      <div className="relative rounded-2xl border border-border bg-card p-5 shadow-[0_24px_60px_-30px_color-mix(in_oklab,var(--primary)_45%,transparent)] sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary">
              <Building2 className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-extrabold text-card-foreground">
                شركة النيل للتشطيبات الحديثة
              </p>
              <p className="text-xs text-muted-foreground">النشاط: مقاولات وتشطيبات</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
            <BadgeCheck className="size-3.5" />
            بيانات متراجعة
          </span>
        </div>

        <dl className="divide-y divide-border">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center gap-3 py-2.5">
              <dt className="flex w-28 shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground sm:w-32">
                <row.icon className="size-3.5 text-primary" />
                {row.label}
              </dt>
              <dd
                dir={row.ltr ? "ltr" : undefined}
                className="min-w-0 flex-1 truncate text-left text-sm font-medium text-card-foreground rtl:text-right"
              >
                {row.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex items-center gap-2 rounded-xl bg-secondary px-3 py-2.5">
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Share2 className="size-3.5 text-primary" />
            السوشيال ميديا
          </span>
          <span className="ms-auto flex flex-wrap gap-1.5">
            {["فيسبوك", "إنستجرام", "لينكدإن", "واتساب"].map((network) => (
              <span
                key={network}
                className="rounded-md border border-border bg-background px-2 py-0.5 text-[11px] font-medium text-foreground"
              >
                {network}
              </span>
            ))}
          </span>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        نموذج سجل واحد من ملف فيه آلاف الشركات — {brand.name}
      </p>
    </div>
  );
}
