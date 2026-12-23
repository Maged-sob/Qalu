import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommunityFeed } from "@/components/community-feed";
import { SiteHeader } from "@/components/site-header";
import { getCopy, isLocale } from "@/lib/i18n";

type PageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const copy = getCopy(locale);
  return {
    title: copy.pageTitle,
    description: copy.pageDescription
  };
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const copy = getCopy(locale);

  return (
    <>
      <SiteHeader locale={locale} copy={copy} />
      <CommunityFeed locale={locale} copy={copy} />
      <footer className="site-footer">
        <p>{copy.footer}</p>
        <a href="#top" className="back-to-top">{copy.backToTop}<span aria-hidden="true">↑</span></a>
      </footer>
    </>
  );
}
