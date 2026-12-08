import { createFileRoute } from "@tanstack/react-router";

import { Contact } from "@/components/landing/contact";
import { Faq } from "@/components/landing/faq";
import { Fields } from "@/components/landing/fields";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";
import { SiteHeader } from "@/components/landing/site-header";
import { Steps } from "@/components/landing/steps";
import { brand } from "@/lib/brand";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${brand.name} — داتا شركات كاملة: عنوان، تليفون، إيميل، سوشيال ميديا` },
      {
        name: "description",
        content:
          "أي داتا شركات أو أصحاب أعمال محتاجها بنوفّرهالك كاملة: الاسم، العنوان، رقم الهاتف، الإيميل، وروابط السوشيال ميديا — في ملف واحد وبسعر بسيط.",
      },
      { property: "og:title", content: `${brand.name} — داتا شركات كاملة بالطلب` },
      {
        property: "og:description",
        content:
          "اسم الشركة، العنوان، رقم الهاتف، الإيميل وروابط السوشيال ميديا في ملف واحد. عيّنة مجانية قبل الدفع.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

export function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Fields />
        <Steps />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
