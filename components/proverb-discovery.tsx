"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale, PageCopy } from "@/lib/i18n";
import {
  getCulturalRegions,
  getProverbLanguages,
  proverbs
} from "@/lib/proverbs";

export function ProverbDiscovery({
  locale,
  copy
}: Readonly<{
  locale: Locale;
  copy: PageCopy;
}>) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [region, setRegion] = useState("");

  const languages = getProverbLanguages();
  const regions = getCulturalRegions(locale);
  const normalizedQuery = query.trim().normalize("NFKC").toLocaleLowerCase();

  const visibleProverbs = useMemo(
    () =>
      proverbs.filter((proverb) => {
        const matchesLanguage = !language || proverb.originalLanguage.code === language;
        const matchesRegion = !region || proverb.culturalRegion[locale] === region;
        const searchableText = [
          proverb.originalText,
          proverb.originalLanguage.names.ar,
          proverb.originalLanguage.names.en,
          proverb.culturalRegion.ar,
          proverb.culturalRegion.en,
          proverb.translations.ar,
          proverb.translations.en,
          proverb.meaning.ar,
          proverb.meaning.en,
          proverb.explanation.ar,
          proverb.explanation.en
        ]
          .join(" ")
          .normalize("NFKC")
          .toLocaleLowerCase();

        return (
          matchesLanguage &&
          matchesRegion &&
          (!normalizedQuery || searchableText.includes(normalizedQuery))
        );
      }),
    [language, locale, normalizedQuery, region]
  );

  function clearFilters() {
    setQuery("");
    setLanguage("");
    setRegion("");
  }

  return (
    <>
      <div className="discovery-controls" role="search">
        <label className="discovery-search">
          <span className="visually-hidden">{copy.searchLabel}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
            <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={copy.searchPlaceholder}
          />
        </label>

        <label className="discovery-filter">
          <span>{copy.languageFilter}</span>
          <select value={language} onChange={(event) => setLanguage(event.target.value)}>
            <option value="">{copy.allLanguages}</option>
            {languages.map((code) => {
              const languageName =
                proverbs.find((proverb) => proverb.originalLanguage.code === code)
                  ?.originalLanguage.names[locale] ?? code;
              return <option key={code} value={code}>{languageName}</option>;
            })}
          </select>
        </label>

        <label className="discovery-filter">
          <span>{copy.regionFilter}</span>
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            <option value="">{copy.allRegions}</option>
            {regions.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </label>
      </div>

      <div className="discovery-results" aria-live="polite">
        {visibleProverbs.length > 0 ? (
          <div className="proverb-grid">
            {visibleProverbs.map((proverb) => (
              <article className="proverb-card" key={proverb.slug}>
                <div className="proverb-card-meta">
                  <span>{proverb.originalLanguage.names[locale]}</span>
                  <span>{proverb.culturalRegion[locale]}</span>
                </div>
                <p
                  className="proverb-original"
                  lang={proverb.originalLanguage.code}
                  dir="auto"
                >
                  {proverb.originalText}
                </p>
                <p className="proverb-translation" lang={locale}>
                  {proverb.translations[locale]}
                </p>
                <p className="proverb-meaning">{proverb.meaning[locale]}</p>
                <div className="proverb-card-footer">
                  <span className="demo-badge">{copy.demoContent}</span>
                  <Link className="proverb-card-link" href={`/${locale}/proverbs/${proverb.slug}`}>
                    {copy.readProverb}<span aria-hidden="true">{copy.direction === "rtl" ? "←" : "→"}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="discovery-empty">
            <p>{copy.noResults}</p>
            <button type="button" className="clear-filters" onClick={clearFilters}>
              {copy.clearFilters}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
