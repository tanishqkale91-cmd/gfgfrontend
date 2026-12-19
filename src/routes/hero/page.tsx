"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/hero/Hero";

function ThemeIcon({ light }: { light: boolean }) {
  return light ? (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.6 3.6 5 5M15 15l1.4 1.4M16.4 3.6 15 5M5 15l-1.4 1.4" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16.5 13.2A7 7 0 0 1 6.8 3.5 7 7 0 1 0 16.5 13.2Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="icon-fill" />
    </svg>
  );
}

function StartupIntro() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }
    const introTimer = window.setTimeout(() => setExiting(true), 2800);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExiting(true);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(introTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!visible) return null;
  return (
    <div
      className={`startup-intro ${exiting ? "is-exiting" : ""}`}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setVisible(false);
      }}
    >
      <div className="intro-frame" aria-hidden="true"><span>GFG / COMMUNITY</span><span>EST. 2025</span></div>
      <div className="intro-lockup" aria-hidden="true">
        <div className="intro-mark"><img src="/assets/gfg-logo.png" alt="" /></div>
        <div className="intro-copy"><h1>GeeksforGeeks</h1><p>A community of builders.</p></div>
      </div>
      <button className="intro-skip" type="button" onClick={() => setExiting(true)} aria-label="Skip introduction">
        SKIP INTRO <span aria-hidden="true">&times;</span>
      </button>
    </div>
  );
}

function SiteNav({ lightMode, setLightMode }: { lightMode: boolean; setLightMode: React.Dispatch<React.SetStateAction<boolean>> }) {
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
    <header className={`nav ${menuOpen ? "is-menu-open" : ""}`}>
      <button className="brand" type="button" onClick={() => { setMenuOpen(false); window.location.assign("/#home"); }}>
        <img className="brand-logo" src="/assets/gfg-logo.png" alt="" />
      </button>
      <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span /><span />
      </button>
      <nav id="site-navigation" aria-label="Main navigation">
        <a style={{ fontSize: "15px" }} className="home-nav-link" href="/#home" onClick={() => setMenuOpen(false)}>HOME</a>
        <a style={{ fontSize: "15px" }} className="home-nav-link" href="/events" onClick={() => setMenuOpen(false)}>EVENTS</a>
        <a style={{ fontSize: "15px" }} className="home-nav-link" href="/mentors" onClick={() => setMenuOpen(false)}>MENTORS</a>
        <a style={{ fontSize: "15px" }} className="home-nav-link" href="/#builds" onClick={() => setMenuOpen(false)}>BUILDS</a>
        <a style={{ fontSize: "15px" }} className="home-nav-link" href="/#people" onClick={() => setMenuOpen(false)}>PEOPLE</a>
<<<<<<< HEAD
        <a className="home-nav-link home-domain-link" href="/#domains" onClick={() => setMenuOpen(false)}>DOMAINS</a>
=======
        <a className="home-nav-link home-domain-link" href="/domains" onClick={() => setMenuOpen(false)}>DOMAINS</a>
>>>>>>> c2da219 (Add domain pages and member profiles)
      </nav>
      <a className="instagram-link" href="https://www.instagram.com/gfg_campusbody_rbu?rpxt=ZDNlZDc0MzIxNw==" target="_blank" rel="noreferrer" aria-label="Open GFG Campus Body RBU on Instagram">
        <InstagramIcon />
        <span className="leading-[22.5px] text-[12px] text-[var(--paper)] tracking-[1.5px]">@GFG_CAMPUSBODY_RBU</span>
      </a>
      <button className="theme-toggle" type="button" onClick={() => setLightMode((mode) => !mode)} aria-label={`Switch to ${lightMode ? "dark" : "light"} mode`} title={`Switch to ${lightMode ? "dark" : "light"} mode`}>
        <ThemeIcon light={lightMode} />
        <span className="text-[10px] tracking-[1.5px]">{lightMode ? "DARK" : "LIGHT"}</span>
      </button>
    </header>
  );
}

export default function HeroPage() {
  const [lightMode, setLightMode] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("gfg-theme");
    setLightMode(saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches);
  }, []);
  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

  return (
    <div className={`app ${lightMode ? "theme-light" : "theme-dark"}`}>
      <StartupIntro />
      <SiteNav lightMode={lightMode} setLightMode={setLightMode} />
      <main>
        <Hero />
      </main>
    </div>
  );
}
