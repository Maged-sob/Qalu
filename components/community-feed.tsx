import Link from "next/link";
import type { PageCopy } from "@/lib/i18n";

export function CommunityFeed({ copy }: Readonly<{ copy: PageCopy }>) {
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

        <div className="community-layout">
          <aside className="side-card side-card-intro" aria-labelledby="intro-title">
            <span className="side-kicker">{copy.ourPurpose}</span>
            <h2 id="intro-title">{copy.introTitle}</h2>
            <p>{copy.introDescription}</p>
            <div className="principle-list">
              <div className="principle-item"><span className="principle-icon">✳</span><span>{copy.principleOne}</span></div>
              <div className="principle-item"><span className="principle-icon">⌁</span><span>{copy.principleTwo}</span></div>
              <div className="principle-item"><span className="principle-icon">◌</span><span>{copy.principleThree}</span></div>
            </div>
          </aside>

          <section className="feed-section" id="community" aria-labelledby="feed-title">
            <div className="feed-heading">
              <div>
                <span className="section-kicker">{copy.communityLabel}</span>
                <h2 id="feed-title">{copy.feedTitle}</h2>
                <p>{copy.feedDescription}</p>
              </div>
              <span className="feed-status"><span className="status-dot" />{copy.earlyDays}</span>
            </div>

            <div className="feed-empty-state">
              <div className="empty-illustration" aria-hidden="true">
                <span className="empty-circle circle-back" />
                <span className="empty-circle circle-front" />
                <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 22.5C18 19.46 20.46 17 23.5 17H49C52.04 17 54.5 19.46 54.5 22.5V42C54.5 45.04 52.04 47.5 49 47.5H36L25 56V47.5H23.5C20.46 47.5 18 45.04 18 42V22.5Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M27 29H45M27 36H40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="empty-kicker">{copy.firstChapter}</span>
              <h3>{copy.emptyTitle}</h3>
              <p>{copy.emptyDescription}</p>
              <span className="connection-note">{copy.connectionNote}</span>
            </div>
          </section>

          <aside className="side-card side-card-about" id="about" aria-labelledby="about-title">
            <span className="side-kicker">{copy.aGlobalHome}</span>
            <h2 id="about-title">{copy.aboutTitle}</h2>
            <p>{copy.aboutDescription}</p>
            <div className="culture-note">
              <span className="culture-glyph" aria-hidden="true">ع</span>
              <p>{copy.cultureNote}</p>
            </div>
            <Link className="about-link" href={`/${copy.direction === "rtl" ? "en" : "ar"}`}>
              {copy.readInOtherLanguage}<span aria-hidden="true">{copy.direction === "rtl" ? "←" : "→"}</span>
            </Link>
          </aside>
        </div>

        <section className="principles-banner" aria-label={copy.principlesLabel}>
          <div><span className="banner-mark">01</span><span>{copy.bannerOne}</span></div>
          <div><span className="banner-mark">02</span><span>{copy.bannerTwo}</span></div>
          <div><span className="banner-mark">03</span><span>{copy.bannerThree}</span></div>
        </section>
      </div>
    </main>
  );
}
