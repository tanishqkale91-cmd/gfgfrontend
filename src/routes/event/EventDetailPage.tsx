"use client";

import { useEffect, useState } from "react";
import type { EventDetail } from "./data";

function ThemeIcon({ light }: { light: boolean }) {
  return light ? (
    <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.5" /><path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.6 3.6 5 5M15 15l1.4 1.4M16.4 3.6 15 5M5 15l-1.4 1.4" /></svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 13.2A7 7 0 0 1 6.8 3.5 7 7 0 1 0 16.5 13.2Z" /></svg>
  );
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" className="icon-fill" /></svg>;
}

function EventNavigation({ lightMode, onThemeToggle }: { lightMode: boolean; onThemeToggle: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const closeOnDesktop = () => { if (window.innerWidth > 900) setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  return (
    <header className={`nav event-detail-nav ${menuOpen ? "is-menu-open" : ""}`}>
      <a className="brand" href="/#home" aria-label="GeeksforGeeks Campus Body home"><img className="brand-logo" src="/assets/gfg-logo.png" alt="" /></a>
      <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="event-site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
      <nav id="event-site-navigation" aria-label="Main navigation">
        <a className="home-nav-link" href="/#home" onClick={() => setMenuOpen(false)}>HOME</a>
        <a className="home-nav-link active" href="/events" onClick={() => setMenuOpen(false)}>EVENTS</a>
        <a className="home-nav-link" href="/#builds" onClick={() => setMenuOpen(false)}>BUILDS</a>
        <a className="home-nav-link" href="/#people" onClick={() => setMenuOpen(false)}>PEOPLE</a>
        <a className="home-nav-link home-domain-link" href="/#domains" onClick={() => setMenuOpen(false)}>DOMAINS</a>
      </nav>
      <a className="instagram-link" href="https://www.instagram.com/gfg_campusbody_rbu?rpxt=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" aria-label="Open GFG Campus Body RBU on Instagram"><InstagramIcon /><span>@GFG_CAMPUSBODY_RBU</span></a>
      <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Switch to ${lightMode ? "dark" : "light"} mode`} title={`Switch to ${lightMode ? "dark" : "light"} mode`}><ThemeIcon light={lightMode} /><span>{lightMode ? "DARK" : "LIGHT"}</span></button>
    </header>
  );
}

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export default function EventDetailPage({ event, index }: { event: EventDetail; index: number }) {
  const [registered, setRegistered] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("gfg-theme");
    setLightMode(saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches);
    setThemeReady(true);
    window.scrollTo(0, 0);
  }, [event.slug]);

  useEffect(() => {
    if (!themeReady) return;
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode, themeReady]);

  const metadata = [
    ["DATE & TIME", event.dateTime],
    ["LOCATION", event.location],
    ["REGISTRATION", event.registration],
    ["STATUS", event.status],
  ];

  return (
    <div className={`app event-detail-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <EventNavigation lightMode={lightMode} onThemeToggle={() => setLightMode((mode) => !mode)} />
      <main>
        <article className="event-detail">
          <a className="domain-back-link" href="/events"><span aria-hidden="true">←</span> BACK TO EVENTS</a>
          <header className="event-detail-header">
            <span>EVENT / {String(index + 1).padStart(2, "0")} / {event.type}</span>
            <h1>{event.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
            <p>{event.meta}</p>
          </header>
          <section className="event-info-strip" aria-label="Event information">
            {metadata.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </section>
          <section className="event-gallery" aria-label={`${event.title.replace(/\n/g, " ")} images`}>
            {[0, 1, 2].map((imageIndex) => <figure key={imageIndex}><img src={event.image} alt={`${event.title.replace(/\n/g, " ")} event moment ${imageIndex + 1}`} /><figcaption>FRAME_{String(imageIndex + 1).padStart(2, "0")} / CHAPTER ARCHIVE</figcaption></figure>)}
          </section>
          <section className="event-description">
            <span>EVENT OVERVIEW / FULL BRIEF</span>
            <div>
              <h2>{event.type}</h2>
              <p>{event.overview}</p>
              <p>{event.meta}<br />STATUS: {event.status}<br />OPEN TO ALL STUDENTS</p>
              {event.slug === "hackathon-calendar" && <button className={`event-register-button ${registered ? "is-registered" : ""}`} type="button" onClick={() => setRegistered(true)} disabled={registered}><span>{registered ? "REGISTRATION RECORDED" : "REGISTER FOR HACKATHON"}</span><ArrowIcon /></button>}
            </div>
          </section>
        </article>
      </main>
      <footer className="event-detail-footer"><span>GFG // COLLEGE CHAPTER</span><span>EVENT RECORD / {String(index + 1).padStart(2, "0")}</span><span>© 2025 / CHAPTER ACTIVE</span></footer>
    </div>
  );
}
