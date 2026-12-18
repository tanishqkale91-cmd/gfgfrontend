import { useEffect, useState } from "react";
import { Link } from "react-router";
import gfgLogo from "./assets/gfg-logo.png";
import memberOne from "./assets/team/member-1.jpg";
import memberTwo from "./assets/team/member-2.jpg";
import memberThree from "./assets/team/member-3.jpg";
import memberFour from "./assets/team/member-4.jpg";
import { eventDetails } from "./eventData";
import { projectDetails } from "./projectData";

type ModalKind = "event" | "project" | "person" | "join" | "feedback" | null;

export type Builder = {
  name: string;
  course: string;
  role: string;
  contributions: number;
  level: string;
  stack: string;
  image?: string;
};

const builders: Builder[] = [
  {
    name: "SHARDUL PATHAK",
    course: "CSE / 2ND YEAR",
    role: "OPEN SOURCE BUILDER",
    contributions: 37,
    level: "07",
    stack: "REACT / NODE / GITHUB",
    image: memberOne,
  },
  {
    name: "SARVESH HARDAS",
    course: "IT / 3RD YEAR",
    role: "BACKEND BUILDER",
    contributions: 32,
    level: "06",
    stack: "RUST / GO / LINUX",
    image: memberTwo,
  },
  {
    name: "KRISH PAROTHI",
    course: "CSE / 2ND YEAR",
    role: "PRODUCT SHIPPER",
    contributions: 29,
    level: "06",
    stack: "NEXT / FIGMA / GITHUB",
    image: memberThree,
  },
  {
    name: "VARAD RAUT",
    course: "AI / 3RD YEAR",
    role: "ML EXPLORER",
    contributions: 26,
    level: "05",
    stack: "PYTHON / PYTORCH / DATA",
    image: memberFour,
  },
  {
    name: "ROHAN MEHTA",
    course: "CSE / 1ST YEAR",
    role: "FRONTEND BUILDER",
    contributions: 24,
    level: "05",
    stack: "REACT / CSS / VITE",
  },
  {
    name: "NEHA IYER",
    course: "IT / 2ND YEAR",
    role: "DESIGN ENGINEER",
    contributions: 22,
    level: "04",
    stack: "FIGMA / REACT / MOTION",
  },
  {
    name: "ARJUN RAO",
    course: "CSE / 3RD YEAR",
    role: "CLOUD BUILDER",
    contributions: 21,
    level: "04",
    stack: "AWS / DOCKER / GO",
  },
  {
    name: "SANA KHAN",
    course: "AI / 2ND YEAR",
    role: "DATA BUILDER",
    contributions: 19,
    level: "04",
    stack: "PYTHON / SQL / PANDAS",
  },
  {
    name: "ADITYA SEN",
    course: "ECE / 2ND YEAR",
    role: "HARDWARE HACKER",
    contributions: 17,
    level: "03",
    stack: "IOT / C++ / ARDUINO",
  },
];

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h13M11 4l6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 4l12 12M16 4L4 16" />
    </svg>
  );
}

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

function InstagramIcon({ selectedHomeStyle = false }: { selectedHomeStyle?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        style={selectedHomeStyle ? { stroke: "var(--paper)" } : undefined}
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        style={selectedHomeStyle ? { stroke: "var(--paper)" } : undefined}
      />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        className="icon-fill"
        style={selectedHomeStyle ? { fill: "var(--paper)" } : undefined}
      />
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

    const introTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2800);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExiting(true);
      }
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
        if (event.target === event.currentTarget) {
          setVisible(false);
        }
      }}
    >
      <div className="intro-frame" aria-hidden="true">
        <span>GFG / COMMUNITY</span>
        <span>EST. 2025</span>
      </div>

      <div className="intro-lockup" aria-hidden="true">
        <div className="intro-mark">
          <img src={gfgLogo} alt="" />
        </div>

        <div className="intro-copy">
          <h1>GeeksforGeeks</h1>
          <p>A community of builders.</p>
        </div>
      </div>

      <button
        className="intro-skip"
        type="button"
        onClick={() => setExiting(true)}
        aria-label="Skip introduction"
      >
        SKIP INTRO <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}

function Button({
  children,
  ghost = false,
  onClick,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  ghost?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      className={`brutal-button ${ghost ? "ghost" : ""} ${className}`.trim()}
      onClick={onClick}
      type={type}
    >
      <span>{children}</span>
      <ArrowIcon />
    </button>
  );
}

export function Modal({ kind, data, close }: { kind: ModalKind; data: any; close: () => void }) {
  if (!kind) return null;
  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${kind} details`}
      onMouseDown={close}
    >
      <div
        className={`case-file ${kind === "join" || kind === "feedback" ? "join-file" : ""}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="close-button" onClick={close} aria-label="Close">
          <CloseIcon />
        </button>
        <div className={`case-index ${kind === "feedback" ? "feedback-case-index" : ""}`}>
          {kind === "feedback" ? "GFG CAMPUS BODY RBU" : `GFG CHAPTER / ${kind.toUpperCase()}`}
        </div>
        {kind === "event" && (
          <>
            <p className="case-number">
              {data.month}.{data.date} / 2025
            </p>
            <h3>{data.title.replace(/\n/g, " ")}</h3>
            <div className="case-grid">
              <div>
                <b>ABOUT</b>
                <p>{data.about}</p>
              </div>
              <div>
                <b>DETAILS</b>
                <p>
                  {data.meta}
                  <br />
                  STATUS: REGISTRATION OPEN
                  <br />
                  OPEN TO ALL STUDENTS
                </p>
              </div>
            </div>
            <Button onClick={() => alert(`${data.cta} selected.`)}>{data.cta}</Button>
          </>
        )}
        {kind === "project" && (
          <>
            <p className="case-number">PROJECT_{data.id}</p>
            <h3>{data.name}</h3>
            <div className="status-track">
              <span style={{ width: `${data.status}%` }} />
            </div>
            <div className="case-grid">
              <div>
                <b>THE PROBLEM</b>
                <p>{data.description}</p>
                <b>THE BUILD</b>
                <p>Built in weekly student sessions with public source, issues and code review.</p>
              </div>
              <div>
                <b>REPOSITORY ACTIVITY</b>
                <p>
                  {data.commits} COMMITS
                  <br />
                  {data.people} CONTRIBUTORS
                  <br />
                  {data.status}% SHIPPED
                </p>
                <b>STACK</b>
                <p>{data.stack.join(" / ")}</p>
              </div>
            </div>
          </>
        )}
        {kind === "person" && (
          <>
            <p className="case-number">BUILDER_PROFILE / LEVEL {data.level}</p>
            <h3>{data.name}</h3>
            <div className="case-grid">
              <div>
                <b>DESIGNATION</b>
                <p>
                  {data.role}
                  <br />
                  {data.course || "GFG COLLEGE CHAPTER"}
                </p>
              </div>
              <div>
                <b>ACTIVITY</b>
                <p>
                  {data.contributions || data.xp / 10} CONTRIBUTIONS
                  <br />
                  04 PROJECTS
                  <br />
                  03 EVENTS
                  <br />
                  07 COLLABORATORS
                </p>
              </div>
            </div>
            <div className="badge-row">
              <span>GITHUB</span>
              <span>BUILDER</span>
              <span>SHIPPER</span>
            </div>
          </>
        )}
        {kind === "join" && (
          <>
            <p className="case-number">CHAPTER MEMBERSHIP / APPLICATION</p>
            <h3>JOIN THE CHAPTER.</h3>
            <form
              className="join-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Application sent. We will be in touch.");
                close();
              }}
            >
              <label>
                YOUR NAME
                <input required placeholder="BUILDER NAME" />
              </label>
              <label>
                EMAIL
                <input required type="email" placeholder="EMAIL@COLLEGE.EDU" />
              </label>
              <label>
                WHAT WILL YOU BUILD?
                <textarea required placeholder="TELL US IN ONE SENTENCE" />
              </label>
              <Button type="submit">SEND APPLICATION</Button>
            </form>
          </>
        )}
        {kind === "feedback" && (
          <>
            <h3 className="feedback-heading">Help us make it better !</h3>
            <form
              className="join-form feedback-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Feedback received. Thanks for improving the system.");
                close();
              }}
            >
              <label>
                YOUR NAME
                <input required placeholder="BUILDER NAME" />
              </label>
              <label>
                EMAIL
                <input type="email" placeholder="EMAIL@COLLEGE.EDU (OPTIONAL)" />
              </label>
              <label>
                WHAT SHOULD WE IMPROVE?
                <textarea required placeholder="SHARE YOUR FEEDBACK" />
              </label>
              <Button className="feedback-submit" type="submit">
                Share your valuable feedback
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function SiteNav({
  lightMode,
  setLightMode,
  activeSection,
  homePresentation,
}: {
  lightMode: boolean;
  setLightMode: React.Dispatch<React.SetStateAction<boolean>>;
  activeSection?: "events" | "builds" | "people" | "domain";
  homePresentation?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navClassName = (section?: "events" | "builds" | "people" | "domain") =>
    [
      activeSection === section && section ? "active" : "",
      homePresentation ? "home-nav-link" : "",
      homePresentation && section === "domain" ? "home-domain-link" : "",
    ]
      .filter(Boolean)
      .join(" ");

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  return (
    <header className={`nav ${menuOpen ? "is-menu-open" : ""}`}>
      {/* ROUTE: / — Link to Main Website Home */}
      <button
        className="brand"
        onClick={() => {
          setMenuOpen(false);
          window.location.assign("/#home");
        }}
      >
        <img className="brand-logo" src={gfgLogo} alt="" />
      </button>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="site-navigation" aria-label="Main navigation">
        {/* ROUTE: / */}
        <a
          style={{ fontSize: "15px" }}
          className={navClassName()}
          href="/#home"
          onClick={() => setMenuOpen(false)}
        >
          HOME
        </a>
        {/* ROUTE: /events — Active parent for event pages */}
        <a
          style={{ fontSize: "15px" }}
          className={navClassName("events")}
          href="/events"
          onClick={() => setMenuOpen(false)}
        >
          EVENTS
        </a>
        {/* ROUTE: /#builds — Builds section in the main website */}
        <a
          style={{ fontSize: "15px" }}
          className={navClassName("builds")}
          href="/#builds"
          onClick={() => setMenuOpen(false)}
        >
          BUILDS
        </a>
        {/* ROUTE: /#people — People section in the main website */}
        <a
          style={{ fontSize: "15px" }}
          className={navClassName("people")}
          href="/#people"
          onClick={() => setMenuOpen(false)}
        >
          PEOPLE
        </a>
        {/* ROUTE: /#domains — Domain section in the main website */}
        <a className={navClassName("domain")} href="/#domains" onClick={() => setMenuOpen(false)}>
          {homePresentation ? "DOMAINS" : "DOMAIN"}
        </a>
      </nav>
      {/* EXTERNAL LINK: GeeksforGeeks Campus Body RBU Instagram */}
      <a
        className="instagram-link"
        href="https://www.instagram.com/gfg_campusbody_rbu?rpxt=ZDNlZDc0MzIxNw=="
        target="_blank"
        rel="noreferrer"
        aria-label="Open GFG Campus Body RBU on Instagram"
      >
        <InstagramIcon selectedHomeStyle={homePresentation} />
        <span className="leading-[22.5px] text-[12px] text-[var(--paper)] tracking-[1.5px]">
          @GFG_CAMPUSBODY_RBU
        </span>
      </a>
      {/* THEME HOOK: Connects every routed page to the main site light/dark state */}
      <button
        className="theme-toggle"
        onClick={() => setLightMode((mode) => !mode)}
        aria-label={`Switch to ${lightMode ? "dark" : "light"} mode`}
        title={`Switch to ${lightMode ? "dark" : "light"} mode`}
      >
        <ThemeIcon light={lightMode} />
        <span className="text-[10px] tracking-[1.5px]">{lightMode ? "DARK" : "LIGHT"}</span>
      </button>
    </header>
  );
}

const domainLinks = [
  { label: "TECHNICAL", path: "/domains/technical" },
  { label: "GRAPHICS", path: "/domains/graphics" },
  { label: "MEDIA", path: "/domains/media" },
  { label: "PUBLIC RELATION", path: "/domains/public-relation" },
  { label: "MANAGEMENT", path: "/domains/management" },
];

export default function HomePage() {
  const [modal, setModal] = useState<{ kind: ModalKind; data?: any }>({ kind: null });
  const [lightMode, setLightMode] = useState(() => {
    const saved = localStorage.getItem("gfg-theme");
    return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
  });
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const open = (kind: Exclude<ModalKind, null>, data?: any) => setModal({ kind, data });
  const tiltCard = (event: React.MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${y * -7}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 9}deg`);
  };
  const resetTilt = (event: React.MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

  return (
    <div className={`app ${lightMode ? "theme-light" : "theme-dark"}`}>
      <StartupIntro />
      <SiteNav homePresentation lightMode={lightMode} setLightMode={setLightMode} />

      <main>
        <section
          id="home"
          className="hero"
          onMouseMove={(e) =>
            setCursor({
              x: (e.clientX / innerWidth - 0.5) * 18,
              y: (e.clientY / innerHeight - 0.5) * 18,
            })
          }
        >
          <div
            className="hero-photo"
            style={{
              transform: `scale(1.06) translate(${cursor.x * -0.3}px, ${cursor.y * -0.3}px)`,
            }}
          />
          <div className="hero-content">
            <h1
              style={{
                transform: `perspective(1100px) rotateX(${cursor.y * -0.035}deg) rotateY(${cursor.x * 0.07}deg)`,
                color: "var(--paper)",
              }}
            >
              WE DON'T
              <br />
              JUST <i>CODE.</i>
              <br />
              <b>WE BUILD.</b>
            </h1>
          </div>
        </section>

        <section id="events" className="events-section">
          <div className="section-title events-title">
            <h2 style={{ fontSize: "100px" }}>
              WHAT'S
              <br />
              HAPPENING.
            </h2>
          </div>
          <div className="poster-wall">
            {eventDetails.map((event, i) => (
              <Link
                key={event.title}
                to="/events"
                className={`event-poster poster-${i} ${event.tone}`}
                onMouseMove={tiltCard}
                onMouseLeave={resetTilt}
              >
                <span className="poster-stamp">{event.stamp}</span>
                <span className="poster-date">
                  <b>{event.date}</b>
                  {event.month}
                </span>
                <span className="poster-title">
                  {event.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </span>
                <span className="poster-type">{event.type}</span>
                <span className="poster-meta">{event.meta}</span>
                <span className="poster-enter">
                  ENTER <ArrowIcon />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section id="people" className="builders-section">
          <div className="builders-copy">
            <h2 style={{ fontSize: "100px" }}>
              WANTED:
              <br />
              <i>BUILDERS.</i>
            </h2>
            <p>Wanted for shipping projects, reviewing pull requests and helping others build.</p>
          </div>
          <div className="wanted-wall" aria-label="Team member wanted posters">
            <svg
              className="wanted-connections"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M50 0 17 16 50 16 83 16 17 50 50 50 83 50 17 84 50 84 83 84M17 16 83 50 17 84M83 16 17 50 83 84M50 16 50 84" />
            </svg>
            {builders.map((member, index) => (
              <button
                key={member.name}
                className={`wanted-poster wanted-${index}`}
                aria-label={`View ${member.name}`}
                onClick={() => open("person", member)}
                onMouseMove={tiltCard}
                onMouseLeave={resetTilt}
              >
                <span className="wanted-topline">
                  MEMBER <i>TEAM_{String(index + 1).padStart(2, "0")}</i>
                </span>
                <span className="wanted-title">BUILDER</span>
                <span className="wanted-portrait" aria-hidden="true">
                  {member.image ? (
                    <img src={member.image} alt="" />
                  ) : (
                    <i>
                      {member.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </i>
                  )}
                </span>
                <span className="wanted-name">{member.name}</span>
                <span className="wanted-for">DOMAIN ROLE</span>
                <strong>{member.role}</strong>
                <span className="wanted-meta">
                  {member.course}
                  <br />
                  {member.stack}
                </span>
                <span className="wanted-view">
                  VIEW PROFILE <ArrowIcon />
                </span>
              </button>
            ))}
          </div>
        </section>

        <section id="domains" className="universe-section">
          <div className="universe-head">
            <h2 className="home-domains-title text-[100px]">
              OUR{" "}
              <span className="fg-inline-italic" style={{ color: "#2F8D46" }}>
                DOMAINS
              </span>
              <br />
            </h2>
          </div>
          <div className="domain-grid">
            {domainLinks.map((domain, index) => (
              <Link className="domain-card" key={domain.path} to={domain.path}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{domain.label}</h3>
                <i aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section id="builds" className="projects-section">
          <div className="section-title builds-title">
            <h2 className="text-[100px]">
              IDEAS
              <br />
              BECOME
              <br />
              <i>SYSTEMS.</i>
            </h2>
          </div>
          <div className="artifact-list">
            {projectDetails.map((project, i) => (
              <Link
                className="artifact"
                key={project.id}
                to={`/builds/${project.slug}`}
                onMouseMove={tiltCard}
                onMouseLeave={resetTilt}
              >
                <div className="artifact-index">
                  PROJECT_{project.id}
                  <span>PROJECT RECORD / 0{i + 1}</span>
                </div>
                <div className="artifact-preview">
                  <div className="mock-window">
                    <div />
                    <div className="mock-title">{project.name.split(" ")[0]}</div>
                    <div className="mock-grid">
                      {Array.from({ length: 12 }).map((_, j) => (
                        <i key={j} />
                      ))}
                    </div>
                  </div>
                  <div className="build-cycle">
                    IDEA <span>→</span> BUILD <span>→</span> BUG <span>→</span> FIX <span>→</span>{" "}
                    SHIP
                  </div>
                </div>
                <div className="artifact-info">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="status-label">
                    <span>STATUS</span>
                    <b>{project.status}% / SHIPPED</b>
                  </div>
                  <div className="status-track">
                    <span style={{ width: `${project.status}%` }} />
                  </div>
                  <div className="artifact-bottom">
                    <span>
                      STACK
                      <br />
                      <b>{project.stack.join(" / ")}</b>
                    </span>
                    <span>
                      ACTIVITY
                      <br />
                      <b>{project.commits} COMMITS</b>
                    </span>
                    <ArrowIcon />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="manifesto">
          <h2
            className="text-[var(--paper)]"
            style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: "70px" }}
          >
            <span className="manifesto-actions">
              <span
                className="text-[var(--olive)]"
                style={{
                  color: "var(--olive)",
                  fontFamily: "Bahiana, sans-serif",
                  fontSize: "80px",
                }}
              >
                CONNECT
              </span>
              <i aria-hidden="true" style={{ fontSize: "50px" }}>
                •
              </i>
              <span
                className="text-[var(--olive)]"
                style={{
                  color: "var(--olive)",
                  fontFamily: "Bahiana, sans-serif",
                  fontSize: "80px",
                }}
              >
                CREATE
              </span>
              <i aria-hidden="true" style={{ fontSize: "50px" }}>
                •
              </i>
              <span
                className="text-[var(--olive)]"
                style={{
                  color: "var(--olive)",
                  fontFamily: "Bahiana, sans-serif",
                  fontSize: "80px",
                }}
              >
                CONTRIBUTE
              </span>
            </span>
            <button className="manifesto-loader" type="button" aria-label="Loading progress">
              <span className="manifesto-loader-track" aria-hidden="true">
                {Array.from({ length: 10 }).map((_, index) => (
                  <i className={index < 6 ? "is-loaded" : ""} key={index} />
                ))}
              </span>
            </button>
            <span
              className="manifesto-statement"
              style={{ color: "var(--olive)", fontSize: "65px" }}
            >
              Build something
              <br />
              people remember
            </span>
          </h2>
          <Button className="manifesto-feedback" onClick={() => open("feedback")}>
            SEND FEEDBACK
          </Button>
        </section>
      </main>

      <footer>
        <span className="text-[18px]">GFG COLLEGE CHAPTER</span>
        <span className="text-[18px]">MADE BY BUILDERS / FOR BUILDERS</span>
        <span className="text-[18px]">© 2026 / CHAPTER ACTIVE</span>
      </footer>
      <Modal kind={modal.kind} data={modal.data} close={() => setModal({ kind: null })} />
    </div>
  );
}
