import { useEffect, useMemo, useState } from "react";
import { SiteNav } from "./App";
import {
  december2026Hackathons,
  loadHackathons,
  type Hackathon,
  type HackathonMode,
} from "./hackathonData";

type Filter = "All" | HackathonMode;

const TODAY = new Date(2026, 11, 10);
const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const filters: Filter[] = ["All", "Online", "Offline", "Hybrid"];

function parseDeadline(value: string) {
  const isoMatch = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    return new Date(Number(isoMatch[1]), Number(isoMatch[2]) - 1, Number(isoMatch[3]));
  }
  return new Date(value);
}

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;
}

function sameDay(first: Date, second: Date) {
  return dateKey(first) === dateKey(second);
}

function monthLabel(date: Date) {
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date);
}

function agendaDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
    .format(date)
    .toUpperCase();
}

// ROUTE: /events/hackathon-calendar — Mounted under /events in the main site router.
export default function HackathonCalendarPage() {
  const [lightMode, setLightMode] = useState(() => {
    const saved = localStorage.getItem("gfg-theme");
    return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
  });
  const [events, setEvents] = useState<Hackathon[]>(december2026Hackathons);
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [activeMonth, setActiveMonth] = useState(new Date(2026, 11, 1));

  useEffect(() => {
    window.scrollTo(0, 0);
    loadHackathons().then(setEvents);
  }, []);

  // THEME HOOK: Connect to the main site theme provider/state when one is introduced.
  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

  const filteredEvents = useMemo(
    () => events.filter((event) => activeFilter === "All" || event.type === activeFilter),
    [activeFilter, events],
  );

  const visibleMonthEvents = useMemo(
    () =>
      filteredEvents
        .filter((event) => {
          const deadline = parseDeadline(event.deadline);
          return (
            deadline.getFullYear() === activeMonth.getFullYear() &&
            deadline.getMonth() === activeMonth.getMonth()
          );
        })
        .sort((first, second) => +parseDeadline(first.deadline) - +parseDeadline(second.deadline)),
    [activeMonth, filteredEvents],
  );

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(activeMonth.getFullYear(), activeMonth.getMonth(), 1);
    const gridStart = new Date(firstOfMonth);
    gridStart.setDate(1 - firstOfMonth.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      return date;
    });
  }, [activeMonth]);

  const eventsByDate = useMemo(() => {
    const grouped = new Map<string, Hackathon[]>();
    filteredEvents.forEach((event) => {
      const key = dateKey(parseDeadline(event.deadline));
      grouped.set(key, [...(grouped.get(key) ?? []), event]);
    });
    return grouped;
  }, [filteredEvents]);

  const changeMonth = (offset: number) => {
    setActiveMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  };

  const hasOpenDeadline = filteredEvents.some((event) => parseDeadline(event.deadline) >= TODAY);

  return (
    <div className={`app hackathon-calendar-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav activeSection="events" lightMode={lightMode} setLightMode={setLightMode} />
      <main className="hackathon-calendar-main">
        {/* ROUTE: /events — Return to Events list */}
        <a className="hackathon-back-link" href="/events">
          <span aria-hidden="true">←</span> BACK TO EVENTS
        </a>

        <header className="hackathon-calendar-hero">
          <span>EVENT / 02 / DATES. DEADLINES. REGISTRATIONS.</span>
          <h1>
            HACKATHON
            <br />
            CALENDAR
          </h1>
          <p>{events.length} HACKATHONS / ONE CALENDAR</p>
        </header>

        <section className="hackathon-info-strip" aria-label="Calendar information">
          <div>
            <span>ACTIVE MONTH</span>
            <strong>{monthLabel(activeMonth).toUpperCase()}</strong>
          </div>
          <div>
            <span>MODES</span>
            <strong>ONLINE / OFFLINE / HYBRID</strong>
          </div>
          <div>
            <span>DEADLINES</span>
            <strong>{filteredEvents.length} TRACKED</strong>
          </div>
          <div>
            <span>STATUS</span>
            <strong className={hasOpenDeadline ? "is-open" : ""}>
              {hasOpenDeadline ? "OPEN" : "CLOSED"}
            </strong>
          </div>
        </section>

        <section className="hackathon-calendar-section" aria-label="Hackathon deadline calendar">
          <div className="hackathon-toolbar">
            <div className="hackathon-filter-group">
              <span>FILTER BY TYPE:</span>
              {filters.map((filter) => (
                <button
                  className={activeFilter === filter ? "active" : ""}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="hackathon-month-controls">
              <button type="button" onClick={() => changeMonth(-1)}>
                &lt; PREV
              </button>
              <button type="button" onClick={() => setActiveMonth(new Date(2026, 11, 1))}>
                TODAY
              </button>
              <button type="button" onClick={() => changeMonth(1)}>
                NEXT &gt;
              </button>
              <span>↗ CLICK ANY EVENT TO REGISTER</span>
            </div>
          </div>

          <div className="hackathon-calendar-desktop">
            <div className="hackathon-weekdays" aria-hidden="true">
              {weekdays.map((weekday) => (
                <span key={weekday}>{weekday}</span>
              ))}
            </div>
            <div className="hackathon-calendar-grid">
              {calendarDays.map((date) => {
                const dayEvents = eventsByDate.get(dateKey(date)) ?? [];
                const isOutsideMonth = date.getMonth() !== activeMonth.getMonth();
                const isToday = sameDay(date, TODAY);
                const weekday = date.getDay();

                return (
                  <div
                    className={`hackathon-day ${isOutsideMonth ? "outside-month" : ""} ${
                      isToday ? "today" : ""
                    }`}
                    key={dateKey(date)}
                  >
                    <div className="hackathon-day-number">
                      <span>{String(date.getDate()).padStart(2, "0")}</span>
                      {isToday && <b>TODAY</b>}
                    </div>
                    <div className="hackathon-day-events">
                      {dayEvents.map((event) => {
                        const isPast = parseDeadline(event.deadline) < TODAY;
                        return (
                          <div
                            className="hackathon-chip-wrap"
                            key={`${event.deadline}-${event.title}`}
                          >
                            {/* EXTERNAL REDIRECT: event.link — Opens registration in a new tab */}
                            <a
                              className={`hackathon-event-chip ${isPast ? "past" : "upcoming"}`}
                              href={event.link}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <strong>{event.title} ↗</strong>
                              <span>
                                {event.organiser} · {event.prizePool || "PRIZE TBA"} · {event.type}
                              </span>
                              <span
                                className={`hackathon-tooltip ${weekday >= 4 ? "align-right" : ""}`}
                                role="tooltip"
                              >
                                <b>{event.title}</b>
                                <i>{event.organiser}</i>
                                <i>
                                  {event.type} / {event.prizePool || "PRIZE POOL TBA"}
                                </i>
                                <em>Click to open registration page in new tab ↗</em>
                              </span>
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hackathon-agenda">
            {visibleMonthEvents.length ? (
              visibleMonthEvents.map((event) => {
                const deadline = parseDeadline(event.deadline);
                const isPast = deadline < TODAY;
                return (
                  <div className="hackathon-agenda-row" key={`${event.deadline}-${event.title}`}>
                    <time dateTime={event.deadline}>{agendaDate(deadline)}</time>
                    {/* EXTERNAL REDIRECT: event.link — Opens registration in a new tab */}
                    <a
                      className={isPast ? "past" : "upcoming"}
                      href={event.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <strong>{event.title} ↗</strong>
                      <span>
                        {event.organiser} · {event.prizePool || "PRIZE TBA"} · {event.type}
                      </span>
                    </a>
                  </div>
                );
              })
            ) : (
              <p className="hackathon-empty">NO DEADLINES TRACKED FOR THIS MONTH / FILTER.</p>
            )}
          </div>
        </section>
      </main>
      <footer>
        <span className="text-[10px]">GFG // COLLEGE CHAPTER</span>
        <span>EVENT_02 / HACKATHON CALENDAR</span>
        <span>© 2026 / DEADLINE TRACKER ACTIVE</span>
      </footer>
    </div>
  );
}
