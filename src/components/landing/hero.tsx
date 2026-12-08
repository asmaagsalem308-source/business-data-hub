import { MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { brand, sectors } from "@/lib/brand";
import { RecordCard } from "@/components/landing/record-card";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border bg-ledger">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-signal/25 to-transparent" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0 animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" />
            داتا شركات وأصحاب أعمال — بالطلب
          </span>

          <h1 className="mt-5 text-4xl leading-[1.2] text-foreground sm:text-5xl sm:leading-[1.15]">
            أي داتا محتاجها…
            <br />
            <span className="relative inline-block px-1">
              <span className="absolute inset-x-0 bottom-1 -z-10 h-5 rounded-sm bg-signal sm:h-6" />
              بنوفّرهالك كاملة
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            اسم الشركة، العنوان، رقم الهاتف، البريد الإلكتروني، وروابط السوشيال ميديا — كل
            البيانات دي في ملف واحد، متراجع وجاهز تتكلم معاه. وسعر بسيط من غير اشتراكات.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="gap-2 rounded-full px-6">
              <a href={brand.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle />
                اطلب داتا على واتساب
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2 rounded-full px-6">
              <a href={brand.phoneHref}>
                <Phone />
                <span dir="ltr" className="tabular-nums">
                  {brand.phoneDisplay}
                </span>
              </a>
            </Button>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" />
              عيّنة مجانية قبل الدفع
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" />
              أرقام وإيميلات متراجعة
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-primary" />
              تسليم Excel أو CSV
            </li>
          </ul>
        </div>

        <div className="min-w-0 lg:pt-6">
          <RecordCard />
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-border bg-ink-band py-3">
        <div className="flex w-max animate-ticker items-center gap-8 whitespace-nowrap">
          {[...sectors, ...sectors].map((sector, index) => (
            <span key={`${sector}-${index}`} className="flex items-center gap-8 text-sm font-medium">
              {sector}
              <span className="size-1.5 rounded-full bg-signal" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
