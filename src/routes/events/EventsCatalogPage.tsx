"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import SiteNav, { saveSiteTheme, useSiteTheme } from "@/components/site-nav/SiteNav";
import { eventDetails } from "@/routes/event/data";
import styles from "./EventsCatalog.module.css";

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export default function EventsCatalogPage() {
  const lightMode = useSiteTheme();

  useEffect(() => {
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
    window.scrollTo(0, 0);
  }, [lightMode]);

  return (
    <div className={`app events-page ${styles.page} ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav lightMode={lightMode} onThemeToggle={() => saveSiteTheme(!lightMode)} active="events" />
      <main>
        <section className={styles.catalog} aria-label="Chapter events">
          <Link className="domain-back-link" href="/#home"><span aria-hidden="true">←</span> BACK HOME</Link>

          <header className={styles.sectionTitle}>
            <div className="section-kicker"><span>01</span><span>EVENTS</span></div>
            <h1 className={styles.sectionHeading}>
              CHAPTER
              <br />
              <i>EVENTS.</i>
            </h1>
          </header>

          <div className={styles.grid}>
            {eventDetails.map((event, index) => (
              <Link className={styles.card} key={event.slug} href={`/events/${event.slug}`}>
                <div className={styles.image}>
                  <Image src={event.image} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" />
                  <span className={styles.stamp}>{event.stamp}</span>
                </div>
                <div className={styles.content}>
                  <span className={styles.index}>EVENT_{String(index + 1).padStart(2, "0")} / {event.type}</span>
                  <h2 className={styles.cardTitle}>{event.title.replace(/\n/g, " ")}</h2>
                  <dl className={styles.metadata}>
                    <div><dt>DATE</dt><dd>{event.dateTime}</dd></div>
                    <div><dt>LOCATION</dt><dd>{event.location}</dd></div>
                  </dl>
                  <p className={styles.overview}>{event.overview}</p>
                  <span className={styles.cardAction}>VIEW DETAILS <ArrowIcon /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <span>GFG // COLLEGE CHAPTER</span>
        <span>EVENTS / CHAPTER CALENDAR</span>
        <span>© 2025 / CHAPTER ACTIVE</span>
      </footer>
    </div>
  );
}
