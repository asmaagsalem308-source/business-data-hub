// Single place for everything the owner may want to change later:
// brand name, contact numbers, packages and sectors.
export const brand = {
  name: "داتا برو",
  tagline: "داتا شركات كاملة… بالطلب",
  // TODO: replace with the real contact number before publishing.
  phoneDisplay: "0100 123 4567",
  phoneHref: "tel:+201001234567",
  whatsappHref: "https://wa.me/201001234567",
  email: "hello@datahub.eg",
  hours: "كل يوم من 10 الصبح لـ 10 بالليل",
} as const;

export type Package = {
  id: string;
  name: string;
  records: string;
  price: string;
  note: string;
  perks: string[];
  featured?: boolean;
};

// Sample prices — confirm the real ones with the owner.
export const packages: Package[] = [
  {
    id: "trial",
    name: "باقة تجريبية",
    records: "500 سجل",
    price: "1,500",
    note: "للتجربة الأول",
    perks: ["عمود لكل بيان", "عيّنة 20 سجل قبل الدفع", "تسليم Excel أو CSV"],
  },
  {
    id: "basic",
    name: "باقة أساسية",
    records: "2,000 سجل",
    price: "4,500",
    note: "الأكثر طلبًا",
    perks: [
      "تصفية بالقطاع والمنطقة",
      "مراجعة الأرقام والإيميلات",
      "تحديث مجاني شهر",
    ],
    featured: true,
  },
  {
    id: "pro",
    name: "باقة احترافية",
    records: "10,000 سجل",
    price: "15,000",
    note: "لفرق المبيعات",
    perks: [
      "أكتر من قطاع في نفس الملف",
      "اسم المسؤول ووظيفته",
      "دعم أولوية وتحديثات شهرين",
    ],
  },
];

export const sectors = [
  "عقارات",
  "مطاعم وكافيهات",
  "عيادات ومراكز طبية",
  "صالات جيم",
  "مدارس وحضانات",
  "مصانع وموردين",
  "متاجر إلكترونية",
  "شركات تسويق",
  "شركات نظافة وصيانة",
  "سيارات وتوكيلات",
  "صيدليات",
  "فنادق ومنتجعات",
] as const;
