import { ClipboardList, FileSpreadsheet, Search } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "قولنا محتاج إيه",
    text: "القطاع، المنطقة، وعدد الشركات. مثال: 2000 مطعم في القاهرة والجيزة.",
  },
  {
    icon: Search,
    number: "02",
    title: "بنجمع وبنراجع",
    text: "بنلمّ البيانات من مصادر متاحة للجمهور ونتأكد إن الأرقام والإيميلات شغالة.",
  },
  {
    icon: FileSpreadsheet,
    number: "03",
    title: "يوصلك الملف",
    text: "Excel أو CSV فيه عمود لكل بيان، خلال يومين لـ 5 أيام حسب الحجم.",
  },
];

export function Steps() {
  return (
    <section id="how" className="border-y border-border bg-ink-band">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl">ثلاث خطوات وخلاص</h2>
          <p className="mt-3 text-base leading-8 opacity-75">
            مفيش تعقيد ولا اجتماعات. انت بتقول الطلب، وبنبعتلك الملف.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-current/15 bg-current/5 p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-signal text-signal-foreground">
                  <step.icon className="size-5" />
                </span>
                <span className="font-display text-3xl font-extrabold text-signal/70 tabular-nums">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-5 text-xl">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 opacity-75">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
