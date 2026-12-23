export const locales = ["ar", "en"] as const;

export type Locale = (typeof locales)[number];
export type PageCopy = (typeof copy)[Locale];

const copy = {
  en: {
    direction: "ltr",
    pageTitle: "A global home for cultural wisdom",
    pageDescription: "Discover the world's proverbs, sayings, and cultural wisdom on Qalu.",
    brandName: "Qalu home",
    brandTagline: "Wisdom, shared",
    mainNavigation: "Main navigation",
    mobileNavigation: "Open site navigation",
    communityNav: "Community",
    aboutNav: "About Qalu",
    heroEyebrow: "A world of wisdom, together",
    heroTitle: "Wisdom travels further when shared.",
    heroDescription: "A welcoming home for the sayings, stories, and lived wisdom that connect cultures across the world.",
    exploreCommunity: "Explore the community",
    artCaption: "Many voices · Shared wisdom",
    ourPurpose: "The idea",
    introTitle: "Every culture has something to teach.",
    introDescription: "Qalu brings people closer through the words communities carry across generations.",
    principleOne: "Original words, always preserved",
    principleTwo: "Meaning with cultural context",
    principleThree: "Sources and voices respected",
    communityLabel: "From around the world",
    feedTitle: "Community feed",
    feedDescription: "Proverbs and perspectives shared across cultures.",
    earlyDays: "A new beginning",
    firstChapter: "The first chapter",
    emptyTitle: "The community starts with a story.",
    emptyDescription: "This is where proverbs, their original words, translations, meanings, and the stories behind them will come together.",
    connectionNote: "The feed will show published community contributions when content storage is connected.",
    aGlobalHome: "Our shared home",
    aboutTitle: "Many roots. One conversation.",
    aboutDescription: "From a familiar saying to a new perspective, every contribution can open a window into another culture.",
    cultureNote: "We keep each proverb in its original language and make room for context, attribution, and thoughtful translation.",
    readInOtherLanguage: "Read in Arabic",
    principlesLabel: "Qalu principles",
    bannerOne: "Original language matters",
    bannerTwo: "Context belongs with wisdom",
    bannerThree: "Every culture is welcome",
    footer: "A global community for proverbs, sayings, and cultural wisdom.",
    backToTop: "Back to top"
  },
  ar: {
    direction: "rtl",
    pageTitle: "بيت عالمي للحكمة الثقافية",
    pageDescription: "اكتشف أمثال العالم وحِكمه ومعارفه الثقافية في قَلو.",
    brandName: "الصفحة الرئيسية لقَلو",
    brandTagline: "حكمة نتشاركها",
    mainNavigation: "التنقل الرئيسي",
    mobileNavigation: "فتح قائمة التنقل",
    communityNav: "المجتمع",
    aboutNav: "عن قَلو",
    heroEyebrow: "حكمة العالم تجمعنا",
    heroTitle: "الحكمة تسافر أبعد حين نتشاركها.",
    heroDescription: "مساحة تجمع الأمثال والحكايات وخبرات الحياة التي تصل بين الثقافات حول العالم.",
    exploreCommunity: "اكتشف المجتمع",
    artCaption: "أصوات كثيرة · حكمة مشتركة",
    ourPurpose: "الفكرة",
    introTitle: "في كل ثقافة ما يستحق أن نتعلمه.",
    introDescription: "تقرّب قَلو الناس من خلال الكلمات التي تتناقلها المجتمعات جيلًا بعد جيل.",
    principleOne: "نحفظ الكلمات بلغتها الأصلية",
    principleTwo: "المعنى مرتبط بسياقه الثقافي",
    principleThree: "نحترم المصادر وأصحاب المعرفة",
    communityLabel: "من كل أنحاء العالم",
    feedTitle: "مساحة المجتمع",
    feedDescription: "أمثال ووجهات نظر تتشاركها الثقافات.",
    earlyDays: "بداية جديدة",
    firstChapter: "الفصل الأول",
    emptyTitle: "تبدأ الحكاية من المجتمع.",
    emptyDescription: "هنا تلتقي الأمثال بلغتها الأصلية، وترجماتها ومعانيها، والحكايات التي تقف وراءها.",
    connectionNote: "ستظهر هنا مساهمات المجتمع المنشورة بعد ربط تخزين المحتوى.",
    aGlobalHome: "مساحتنا المشتركة",
    aboutTitle: "جذور متعددة. وحوار واحد.",
    aboutDescription: "من مثل مألوف إلى وجهة نظر جديدة، يمكن لكل مساهمة أن تفتح نافذة على ثقافة أخرى.",
    cultureNote: "نحفظ كل مثل بلغته الأصلية، ونفسح المجال لسياقه ومصدره وترجمته المتأنية.",
    readInOtherLanguage: "اقرأ بالإنجليزية",
    principlesLabel: "مبادئ قَلو",
    bannerOne: "اللغة الأصلية جزء من الحكاية",
    bannerTwo: "السياق رفيق الحكمة",
    bannerThree: "كل الثقافات مرحّب بها",
    footer: "مجتمع عالمي للأمثال والحِكم والمعرفة الثقافية.",
    backToTop: "العودة إلى الأعلى"
  }
} as const;

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getCopy(locale: Locale): PageCopy {
  return copy[locale];
}
