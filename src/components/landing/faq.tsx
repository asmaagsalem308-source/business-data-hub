import { brand } from "@/lib/brand";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const questions = [
  {
    q: "الداتا بتتجمع منين؟",
    a: "من مصادر متاحة للجمهور: المواقع الرسمية للشركات، صفحات السوشيال ميديا، الأدلة التجارية، والسجلات المعلنة. بنراجع كل بيان يدويًا قبل التسليم.",
  },
  {
    q: "ممكن أجرب قبل ما أدفع؟",
    a: "أيوه. بنبعتلك عيّنة من 20 لـ 30 سجل من نفس القطاع اللي انت طالبه، ولو ماشية معاك تكمل.",
  },
  {
    q: "الملف هييجي إزاي؟",
    a: "ملف Excel أو CSV، عمود لكل بيان: الاسم، العنوان، التليفون، الإيميل، الموقع، وروابط السوشيال. يوصلك على تلجرام أو بالإيميل.",
  },
  {
    q: "بيستنى كام يوم؟",
    a: "من يومين لـ 5 أيام حسب عدد الشركات والقطاع. الباقات الكبيرة ممكن تتقسّم على دفعات تسليم.",
  },
  {
    q: "الداتا بتتحدّث؟",
    a: "بنراجع الأرقام والإيميلات قبل التسليم، وفي الباقات الأساسية والاحترافية في تحديث مجاني لمدة شهر أو شهرين.",
  },
  {
    q: "بتشتغلوا فين؟",
    a: "كل محافظات مصر، ودول عربية حسب الطلب. قولنا المنطقة والقطاع ونقولك متاح ولا لأ.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl text-foreground sm:text-4xl">أسئلة بتتكرر كتير</h2>
          <p className="mt-3 text-base leading-8 text-muted-foreground">
            ولو سؤالك مش هنا، كلّمنا على{" "}
            <span dir="ltr" className="font-medium tabular-nums text-foreground">
              {brand.telegramDisplay}
            </span>{" "}
            وهنرد عليك في نفس الوقت.
          </p>
        </div>

        <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-5">
          {questions.map((item, index) => (
            <AccordionItem key={item.q} value={`item-${index}`} className="border-b-0 py-1">
              <AccordionTrigger className="text-right text-base font-bold hover:no-underline">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-7 text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
