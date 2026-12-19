"use client";

import Link from "next/link";
import { useEffect } from "react";
import SiteNav, { saveSiteTheme, useSiteTheme } from "@/components/site-nav/SiteNav";
import { domains } from "./data";
import styles from "./Domains.module.css";

export default function DomainCatalogPage() {
  const lightMode = useSiteTheme();

  useEffect(() => {
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
    window.scrollTo(0, 0);
  }, [lightMode]);

  return (
    <div className={`app ${styles.page} ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav lightMode={lightMode} onThemeToggle={() => saveSiteTheme(!lightMode)} active="domains" />
      <main className={styles.catalog}>
        <div className={styles.topline}><Link className="domain-back-link" href="/#home">← BACK HOME</Link><span>GFG / CAMPUS BODY / 2026</span></div>
        <header className={styles.heading}>
          <span className={styles.eyebrow}>THE PEOPLE BEHIND THE WORK <i>— 05 DOMAINS</i></span>
          <h1>OUR <em>DOMAINS</em></h1>
          <p>Different strengths. One community. Find the space where you want to build.</p>
        </header>
        <section className={styles.domainGrid} aria-label="Explore our domains">
          {domains.map((domain) => (
            <Link className={styles.domainCard} href={`/domains/${domain.slug}`} key={domain.slug}>
              <span className={styles.number}>{domain.number}</span>
              <span className={styles.cardTitle}>{domain.name}</span>
              <span className={styles.cardRule} aria-hidden="true" />
              <span className={styles.cardHint}>EXPLORE DOMAIN ↗</span>
            </Link>
          ))}
        </section>
        <div className={styles.bottomline}><span>MAKE SOMETHING THAT MATTERS.</span><span>GFG // RBU</span></div>
      </main>
    </div>
  );
}
