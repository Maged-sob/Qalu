import Link from "next/link";
import type { Locale, PageCopy } from "@/lib/i18n";
import { BrandMark } from "@/components/brand-mark";
import { MobileNavigation } from "@/components/mobile-navigation";

export function SiteHeader({
  locale,
  copy,
  proverbSlug
}: Readonly<{
  locale: Locale;
  copy: PageCopy;
  proverbSlug?: string;
}>) {
  const otherLocale = locale === "ar" ? "en" : "ar";
  const otherLocaleLabel = locale === "ar" ? "English" : "العربية";
  const languageHref = proverbSlug
    ? `/${otherLocale}/proverbs/${proverbSlug}`
    : `/${otherLocale}`;

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link className="brand" href={`/${locale}`} aria-label={copy.brandName}>
          <BrandMark />
          <span className="brand-copy">
            <span className="brand-name">Qalu</span>
            <span className="brand-tagline">{copy.brandTagline}</span>
          </span>
        </Link>

        <nav className="primary-nav" aria-label={copy.mainNavigation}>
          <a className="nav-link active" href={`/${locale}#community`}>{copy.communityNav}</a>
          <a className="nav-link" href={`/${locale}#about`}>{copy.aboutNav}</a>
        </nav>

        <MobileNavigation locale={locale} copy={copy} />

        <Link className="language-switch" href={languageHref} lang={otherLocale}>
          <span aria-hidden="true">◎</span>
          {otherLocaleLabel}
        </Link>
      </div>
    </header>
  );
}
