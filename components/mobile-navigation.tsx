import type { Locale, PageCopy } from "@/lib/i18n";

export function MobileNavigation({
  locale,
  copy
}: Readonly<{
  locale: Locale;
  copy: PageCopy;
}>) {
  return (
    <details className="mobile-navigation">
      <summary className="mobile-navigation-trigger">
        <span className="visually-hidden">{copy.mobileNavigation}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 7H20M4 12H20M4 17H20"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </summary>
      <nav className="mobile-navigation-panel" aria-label={copy.mainNavigation}>
        <a className="mobile-navigation-link" href={`/${locale}#community`}>{copy.communityNav}</a>
        <a className="mobile-navigation-link" href={`/${locale}#about`}>{copy.aboutNav}</a>
      </nav>
    </details>
  );
}
