"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import SiteNav, { saveSiteTheme, useSiteTheme } from "@/components/site-nav/SiteNav";
import type { EventDetail } from "./data";

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export default function EventDetailPage({ event, index }: { event: EventDetail; index: number }) {
  const [registered, setRegistered] = useState(false);
  const lightMode = useSiteTheme();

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
      <SiteNav lightMode={lightMode} onThemeToggle={() => saveSiteTheme(!lightMode)} active="events" />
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
