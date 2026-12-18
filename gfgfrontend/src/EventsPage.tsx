import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowIcon, SiteNav } from "./App";
import { eventDetails } from "./eventData";

export default function EventsPage() {
  const [lightMode, setLightMode] = useState(() => {
    const saved = localStorage.getItem("gfg-theme");
    return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

  return (
    <div className={`app events-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav activeSection="events" lightMode={lightMode} setLightMode={setLightMode} />
      <main>
        <section className="events-catalog">
          <a className="domain-back-link" href="/#home">
            <span aria-hidden="true">←</span> BACK HOME
          </a>

          <div className="section-title">
            <div className="section-kicker">
              <span>01</span>
              <span>EVENTS</span>
            </div>
            <h2>
              CHAPTER
              <br />
              <i>EVENTS.</i>
            </h2>
          </div>

          <div className="events-catalog-grid">
            {eventDetails.map((event, index) => (
              <Link className="events-catalog-card" key={event.slug} to={`/events/${event.slug}`}>
                <div className="events-catalog-image">
                  <img src={event.image} alt="" />
                  <span>{event.stamp}</span>
                </div>
                <div className="events-catalog-content">
                  <span className="events-catalog-index">
                    EVENT_{String(index + 1).padStart(2, "0")} / {event.type}
                  </span>
                  <h3>{event.title.replace(/\n/g, " ")}</h3>
                  <dl>
                    <div>
                      <dt>DATE</dt>
                      <dd>{event.dateTime}</dd>
                    </div>
                    <div>
                      <dt>LOCATION</dt>
                      <dd>{event.location}</dd>
                    </div>
                  </dl>
                  <p>{event.overview}</p>
                  <span className="events-catalog-link">
                    VIEW DETAILS <ArrowIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <span className="text-[10px]">GFG // COLLEGE CHAPTER</span>
        <span>EVENTS / CHAPTER CALENDAR</span>
        <span>© 2025 / CHAPTER ACTIVE</span>
      </footer>
    </div>
  );
}
