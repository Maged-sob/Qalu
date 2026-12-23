import type { Locale } from "@/lib/i18n";

export type VerificationStatus = "unverified" | "community-reported" | "verified";

export type Proverb = Readonly<{
  slug: string;
  originalText: string;
  originalLanguage: Readonly<{
    code: string;
    names: Readonly<Record<Locale, string>>;
  }>;
  culturalRegion: Readonly<Record<Locale, string>>;
  translations: Readonly<Record<Locale, string>>;
  meaning: Readonly<Record<Locale, string>>;
  explanation: Readonly<Record<Locale, string>>;
  source: string | null;
  verificationStatus: VerificationStatus;
  isDemonstration: boolean;
}>;

export const proverbs: readonly Proverb[] = [
  {
    slug: "patience-brings-relief",
    originalText: "الصبر مفتاح الفرج",
    originalLanguage: {
      code: "ar",
      names: { ar: "العربية", en: "Arabic" }
    },
    culturalRegion: {
      ar: "مجتمعات ناطقة بالعربية؛ البلد غير محدد",
      en: "Arabic-speaking communities; country not established"
    },
    translations: {
      ar: "الصبر مفتاح الفرج",
      en: "Patience is the key to relief."
    },
    meaning: {
      ar: "يشجّع المثل على التمهّل والثبات عند مواجهة الشدائد.",
      en: "This saying encourages patience and perseverance through difficulty."
    },
    explanation: {
      ar: "تُعرض هذه الصياغة مثالًا توضيحيًا فقط. لا ننسبها إلى بلد أو زمن أو مصدر تاريخي محدد.",
      en: "This wording is shown as a demonstration only. No specific country, period, or historical source is asserted."
    },
    source: null,
    verificationStatus: "unverified",
    isDemonstration: true
  },
  {
    slug: "stitch-in-time",
    originalText: "A stitch in time saves nine.",
    originalLanguage: {
      code: "en",
      names: { ar: "الإنجليزية", en: "English" }
    },
    culturalRegion: {
      ar: "مجتمعات ناطقة بالإنجليزية؛ البلد غير محدد",
      en: "English-speaking communities; country not established"
    },
    translations: {
      ar: "غرزة في وقتها توفر تسعًا.",
      en: "A stitch in time saves nine."
    },
    meaning: {
      ar: "معالجة المشكلة مبكرًا قد تمنع أن تصبح أكبر وأكثر كلفة.",
      en: "Addressing a problem early can prevent it from becoming larger and harder to fix."
    },
    explanation: {
      ar: "هذا شرح معاصر لأغراض العرض، وليس توثيقًا لأصل المثل أو تاريخه.",
      en: "This is a present-day explanatory note for the demo, not a claim about the saying's origin or history."
    },
    source: null,
    verificationStatus: "unverified",
    isDemonstration: true
  },
  {
    slug: "better-late-than-never",
    originalText: "Más vale tarde que nunca.",
    originalLanguage: {
      code: "es",
      names: { ar: "الإسبانية", en: "Spanish" }
    },
    culturalRegion: {
      ar: "مجتمعات ناطقة بالإسبانية؛ البلد غير محدد",
      en: "Spanish-speaking communities; country not established"
    },
    translations: {
      ar: "أن تأتي متأخرًا خير من ألا تأتي أبدًا.",
      en: "Better late than never."
    },
    meaning: {
      ar: "إنجاز الأمر متأخرًا أفضل من تركه دون إنجاز.",
      en: "Doing something late is better than not doing it at all."
    },
    explanation: {
      ar: "هذا شرح لمعنى العبارة في العرض التجريبي، من دون ادعاء أصل أو نسبة تاريخية.",
      en: "This demo explains the expression's meaning without asserting a historical origin or attribution."
    },
    source: null,
    verificationStatus: "unverified",
    isDemonstration: true
  },
  {
    slug: "even-monkeys-fall",
    originalText: "猿も木から落ちる",
    originalLanguage: {
      code: "ja",
      names: { ar: "اليابانية", en: "Japanese" }
    },
    culturalRegion: {
      ar: "مجتمعات ناطقة باليابانية؛ البلد غير موثق هنا",
      en: "Japanese-speaking communities; country not sourced here"
    },
    translations: {
      ar: "حتى القرود تسقط من الأشجار.",
      en: "Even monkeys fall from trees."
    },
    meaning: {
      ar: "حتى الخبير قد يخطئ أحيانًا.",
      en: "Even an experienced person can make a mistake."
    },
    explanation: {
      ar: "أُدرجت العبارة للتوضيح فقط؛ لم يُضف إليها مصدر أو ادعاء عن تاريخها.",
      en: "Included for demonstration only; no source or historical claim is attached."
    },
    source: null,
    verificationStatus: "unverified",
    isDemonstration: true
  }
];

export function getProverbBySlug(slug: string): Proverb | undefined {
  return proverbs.find((proverb) => proverb.slug === slug);
}

export function getProverbLanguages(): readonly string[] {
  return [...new Set(proverbs.map((proverb) => proverb.originalLanguage.code))].sort();
}

export function getCulturalRegions(locale: Locale): readonly string[] {
  return [...new Set(proverbs.map((proverb) => proverb.culturalRegion[locale]))].sort();
}
