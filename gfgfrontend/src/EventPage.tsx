import { useEffect, useState } from "react";
import { ArrowIcon, SiteNav } from "./App";
import type { EventDetail } from "./eventData";

export default function EventPage({ event, index }: { event: EventDetail; index: number }) {
  const [registered, setRegistered] = useState(false);
  const [lightMode, setLightMode] = useState(() => {
    const saved = localStorage.getItem("gfg-theme");
    return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [event.slug]);

  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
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
      <SiteNav activeSection="events" lightMode={lightMode} setLightMode={setLightMode} />
      <main>
        <article className="event-detail">
          <a className="domain-back-link" href="/events">
            <span aria-hidden="true">←</span> BACK TO EVENTS
          </a>

          <header className="event-detail-header">
            <span>
              EVENT / {String(index + 1).padStart(2, "0")} / {event.type}
            </span>
            <h1>
              {event.title.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{event.meta}</p>
          </header>

          <section className="event-info-strip" aria-label="Event information">
            {metadata.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </section>

          <section
            className="event-gallery"
            aria-label={`${event.title.replace(/\n/g, " ")} images`}
          >
            {[0, 1, 2].map((imageIndex) => (
              <figure key={imageIndex}>
                <img
                  src={event.image}
                  alt={`${event.title.replace(/\n/g, " ")} event moment ${imageIndex + 1}`}
                />
                <figcaption>
                  FRAME_{String(imageIndex + 1).padStart(2, "0")} / CHAPTER ARCHIVE
                </figcaption>
              </figure>
            ))}
          </section>

          <section className="event-description">
            <span>EVENT OVERVIEW / FULL BRIEF</span>
            <div>
              <h2>{event.type}</h2>
              <p>{event.overview}</p>
              <p>
                {event.meta}
                <br />
                STATUS: {event.status}
                <br />
                OPEN TO ALL STUDENTS
              </p>
              {event.slug === "hackathon-calendar" && (
                <button
                  className={`event-register-button ${registered ? "is-registered" : ""}`}
                  type="button"
                  onClick={() => setRegistered(true)}
                  disabled={registered}
                >
                  <span>{registered ? "REGISTRATION RECORDED" : "REGISTER FOR HACKATHON"}</span>
                  <ArrowIcon />
                </button>
              )}
            </div>
          </section>
        </article>
      </main>
      <footer>
        <span className="text-[10px]">GFG // COLLEGE CHAPTER</span>
        <span>EVENT RECORD / {String(index + 1).padStart(2, "0")}</span>
        <span>© 2025 / CHAPTER ACTIVE</span>
      </footer>
    </div>
  );
}
