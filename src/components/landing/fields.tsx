import {
  Building2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Share2,
  Tag,
  User,
} from "lucide-react";

import { sectors } from "@/lib/brand";

const fields = [
  { icon: Building2, title: "اسم الشركة", text: "الاسم التجاري زي ما هو مسجّل." },
  { icon: MapPin, title: "العنوان", text: "المدينة، المنطقة، وأقرب شارع." },
  { icon: Phone, title: "رقم الهاتف", text: "خط الشركة وموبايل المسؤول." },
  { icon: Mail, title: "البريد الإلكتروني", text: "إيميل رسمي بيتراجع قبل التسليم." },
  { icon: Globe, title: "الموقع الإلكتروني", text: "لينك الموقع لو موجود." },
  { icon: Share2, title: "روابط السوشيال", text: "فيسبوك، إنستجرام، لينكدإن، تيك توك." },
  { icon: Tag, title: "النشاط والمجال", text: "القطاع وحجم النشاط التقريبي." },
  { icon: User, title: "اسم المسؤول", text: "اللي بتتكلم معاه بالظبط ووظيفته." },
];

export function Fields() {
  return (
    <section id="fields" className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl text-foreground sm:text-4xl">إيه اللي هيوصلك في كل سجل</h2>
        <p className="mt-3 text-base leading-8 text-muted-foreground">
          مش مجرد اسم ورقم. كل شركة بتيجي ومعها كل البيانات اللي تخليك تقدر تواصل وتبيع من
            أول مرة.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map((field) => (
          <div
            key={field.title}
            className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <span className="grid size-10 place-items-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <field.icon className="size-5" />
            </span>
            <h3 className="mt-4 text-base font-extrabold text-card-foreground">{field.title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{field.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-dashed border-border bg-secondary/60 p-6">
        <p className="font-display text-lg font-extrabold text-foreground">
          أي قطاع في مصر… قولنا عليه
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {sectors.map((sector) => (
            <span
              key={sector}
              className="rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-foreground"
            >
              {sector}
            </span>
          ))}
          <span className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
            وقطاعات تانية بالطلب
          </span>
        </div>
      </div>
    </section>
  );
}
