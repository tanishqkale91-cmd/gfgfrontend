"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { EventDetail } from "./data";

const THEME_CHANGE_EVENT = "gfg-theme-change";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function getThemeSnapshot() {
  const saved = localStorage.getItem("gfg-theme");
  return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
}

function getServerThemeSnapshot() {
  return false;
}

function saveTheme(lightMode: boolean) {
  localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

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
      <Link className="brand" href="/#home" aria-label="GeeksforGeeks Campus Body home"><Image className="brand-logo" src="/assets/gfg-logo.png" alt="" width={42} height={29} priority /></Link>
      <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="event-site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
      <nav id="event-site-navigation" aria-label="Main navigation">
        <Link className="home-nav-link" href="/#home" onClick={() => setMenuOpen(false)}>HOME</Link>
        <Link className="home-nav-link active" href="/events" onClick={() => setMenuOpen(false)}>EVENTS</Link>
        <Link className="home-nav-link" href="/#builds" onClick={() => setMenuOpen(false)}>BUILDS</Link>
        <Link className="home-nav-link" href="/#people" onClick={() => setMenuOpen(false)}>PEOPLE</Link>
        <Link className="home-nav-link home-domain-link" href="/#domains" onClick={() => setMenuOpen(false)}>DOMAINS</Link>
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
  const lightMode = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [event.slug]);

  useEffect(() => {
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

  const metadata = [
    ["DATE & TIME", event.dateTime],
    ["LOCATION", event.location],
    ["REGISTRATION", event.registration],
    ["STATUS", event.status],
  ];

  return (
    <div className={`app event-detail-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <EventNavigation lightMode={lightMode} onThemeToggle={() => saveTheme(!lightMode)} />
      <main>
        <article className="event-detail">
          <Link className="domain-back-link" href="/events"><span aria-hidden="true">←</span> BACK TO EVENTS</Link>
          <header className="event-detail-header">
            <span>EVENT / {String(index + 1).padStart(2, "0")} / {event.type}</span>
            <h1>{event.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
            <p>{event.meta}</p>
          </header>
          <section className="event-info-strip" aria-label="Event information">
            {metadata.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </section>
          <section className="event-gallery" aria-label={`${event.title.replace(/\n/g, " ")} images`}>
            {[0, 1, 2].map((imageIndex) => <figure key={imageIndex}><Image src={event.image} alt={`${event.title.replace(/\n/g, " ")} event moment ${imageIndex + 1}`} fill sizes="(max-width: 600px) 100vw, 65vw" /><figcaption>FRAME_{String(imageIndex + 1).padStart(2, "0")} / CHAPTER ARCHIVE</figcaption></figure>)}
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
