import { Clock, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { brand } from "@/lib/brand";

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-ink-band">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 text-center sm:py-20">
        <h2 className="mx-auto max-w-2xl text-3xl leading-snug sm:text-4xl">
          قُولنا محتاج أي داتا… وهنبعتلك عيّنة الأول
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-8 opacity-75">
          اكتب القطاع والمنطقة وعدد الشركات، وهقولك متاح كام وسعره قد إيه.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg" className="gap-2 rounded-full bg-signal px-7 text-signal-foreground hover:bg-signal/90">
            <a href={brand.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle />
              كلّمنا على واتساب
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="gap-2 rounded-full border-current/25 bg-transparent px-7 hover:bg-current/10"
          >
            <a href={brand.phoneHref}>
              <Phone />
              <span dir="ltr" className="tabular-nums">
                {brand.phoneDisplay}
              </span>
            </a>
          </Button>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sm opacity-70">
          <Clock className="size-4" />
          {brand.hours}
        </p>
      </div>
    </section>
  );
}
