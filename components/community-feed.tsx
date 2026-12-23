import type { Locale, PageCopy } from "@/lib/i18n";
import { ProverbDiscovery } from "@/components/proverb-discovery";

export function CommunityFeed({
  locale,
  copy
}: Readonly<{
  locale: Locale;
  copy: PageCopy;
}>) {
  return (
    <main className="main-content">
      <div className="content-container">
        <section className="welcome-panel" aria-labelledby="welcome-title">
          <div className="welcome-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />{copy.heroEyebrow}</span>
            <h1 id="welcome-title">{copy.heroTitle}</h1>
            <p className="welcome-description">{copy.heroDescription}</p>
            <a className="text-link" href="#community">
              {copy.exploreCommunity}<span aria-hidden="true">{copy.direction === "rtl" ? "←" : "→"}</span>
            </a>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <span className="art-orbit orbit-one" />
            <span className="art-orbit orbit-two" />
            <span className="art-sun" />
            <span className="art-leaf leaf-one" />
            <span className="art-leaf leaf-two" />
            <span className="art-stem" />
            <span className="art-caption">{copy.artCaption}</span>
          </div>
        </section>

        <section className="discovery-section" id="community" aria-labelledby="discovery-title">
          <div className="discovery-heading">
            <span className="section-kicker">{copy.communityLabel}</span>
            <h2 id="discovery-title">{copy.discoveryTitle}</h2>
            <p>{copy.discoveryDescription}</p>
          </div>
          <ProverbDiscovery locale={locale} copy={copy} />
        </section>

        <aside className="discovery-about side-card side-card-about" id="about" aria-labelledby="about-title">
          <span className="side-kicker">{copy.aGlobalHome}</span>
          <h2 id="about-title">{copy.aboutTitle}</h2>
          <p>{copy.aboutDescription}</p>
          <div className="culture-note">
            <span className="culture-glyph" aria-hidden="true">ع</span>
            <p>{copy.cultureNote}</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
