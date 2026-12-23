import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProverbShareButton } from "@/components/proverb-share-button";
import { SiteHeader } from "@/components/site-header";
import { getCopy, isLocale, locales } from "@/lib/i18n";
import { getProverbBySlug, proverbs } from "@/lib/proverbs";

type PageProps = Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    proverbs.map((proverb) => ({ locale, slug: proverb.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const proverb = getProverbBySlug(slug);
  if (!proverb) {
    return {};
  }

  return {
    title: proverb.translations[locale],
    description: proverb.meaning[locale],
    alternates: {
      canonical: `/${locale}/proverbs/${proverb.slug}`
    }
  };
}

export default async function ProverbDetailsPage({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const proverb = getProverbBySlug(slug);
  if (!proverb) {
    notFound();
  }

  const copy = getCopy(locale);
  const verificationLabel = {
    unverified: copy.unverified,
    "community-reported": copy.communityReported,
    verified: copy.verified
  }[proverb.verificationStatus];

  return (
    <>
      <SiteHeader locale={locale} copy={copy} proverbSlug={proverb.slug} />
      <main className="proverb-detail-main">
        <div className="proverb-detail-container">
          <Link className="detail-back-link" href={`/${locale}#community`}>
            <span aria-hidden="true">{copy.direction === "rtl" ? "→" : "←"}</span>
            {copy.backToDiscovery}
          </Link>

          <article className="proverb-detail-card">
            <div className="detail-badges">
              {proverb.isDemonstration && <span className="demo-badge">{copy.demoContent}</span>}
              <span className="verification-badge">{verificationLabel}</span>
            </div>

            <h1
              className="detail-title"
              lang={proverb.originalLanguage.code}
              dir="auto"
            >
              {proverb.originalText}
            </h1>

            <section className="detail-section">
              <h2>{copy.translation}</h2>
              <p lang="ar" dir="rtl">{proverb.translations.ar}</p>
              <p lang="en" dir="ltr">{proverb.translations.en}</p>
            </section>

            <section className="detail-section">
              <h2>{copy.meaningLabel}</h2>
              <p>{proverb.meaning[locale]}</p>
            </section>

            <section className="detail-section">
              <h2>{copy.explanationLabel}</h2>
              <p>{proverb.explanation[locale]}</p>
            </section>

            <dl className="detail-metadata">
              <div>
                <dt>{copy.languageLabel}</dt>
                <dd lang={proverb.originalLanguage.code}>{proverb.originalLanguage.names[locale]}</dd>
              </div>
              <div>
                <dt>{copy.regionLabel}</dt>
                <dd>{proverb.culturalRegion[locale]}</dd>
              </div>
              <div>
                <dt>{copy.sourceLabel}</dt>
                <dd>{proverb.source ?? copy.noSource}</dd>
              </div>
              <div>
                <dt>{copy.verificationLabel}</dt>
                <dd>{verificationLabel}</dd>
              </div>
            </dl>

            <ProverbShareButton copy={copy} title={proverb.translations[locale]} />
          </article>
        </div>
      </main>
      <footer className="site-footer">
        <p>{copy.footer}</p>
        <a href={`/${locale}#top`} className="back-to-top">
          {copy.backToTop}<span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
