import { useEffect, useState } from "react";
import { ArrowIcon, Modal, SiteNav, type Builder } from "./App";
import type { DomainDetail } from "./domainData";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export default function DomainPage({ domain }: { domain: DomainDetail }) {
  const [selectedMember, setSelectedMember] = useState<Builder | null>(null);
  const [lightMode, setLightMode] = useState(() => {
    const saved = localStorage.getItem("gfg-theme");
    return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [domain.slug]);

  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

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

  return (
    <div className={`app domain-detail-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav activeSection="domain" lightMode={lightMode} setLightMode={setLightMode} />
      <main>
        <section className="builders-section domain-detail-section">
          <a className="domain-back-link text-[12px]" href="/#domains">
            <span aria-hidden="true">←</span> BACK TO DOMAINS
          </a>
          <div className="builders-copy">
            <h2>
              {domain.title}
              <br />
              {domain.slug === "technical" ? (
                <span className="fg-inline-italic">TEAM.</span>
              ) : (
                <i>TEAM.</i>
              )}
            </h2>
            <p>{domain.description}</p>
          </div>
          <div className="wanted-wall" aria-label={`${domain.title} team members`}>
            <svg
              className="wanted-connections"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M50 0 17 16 50 16 83 16 17 50 50 50 83 50 17 84 50 84 83 84M17 16 83 50 17 84M83 16 17 50 83 84M50 16 50 84" />
            </svg>
            {domain.members.map((member, index) => (
              <button
                key={member.name}
                className={`wanted-poster wanted-${index}`}
                aria-label={`View ${member.name}`}
                onClick={() => setSelectedMember(member)}
                onMouseMove={tiltCard}
                onMouseLeave={resetTilt}
              >
                <span className="wanted-topline">
                  MEMBER{" "}
                  <i>
                    {domain.code}_{String(index + 1).padStart(2, "0")}
                  </i>
                </span>
                <span className="wanted-title">BUILDER</span>
                <span className="wanted-portrait" aria-hidden="true">
                  {member.image ? (
                    <img src={member.image} alt="" />
                  ) : (
                    <i>{initials(member.name)}</i>
                  )}
                  <b>{member.level}</b>
                </span>
                <span className="wanted-name">{member.name}</span>
                <span className="wanted-for">{domain.title} ROLE</span>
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
      </main>
      <footer>
        <span className="text-[10px]">GFG // COLLEGE CHAPTER</span>
        <span>{domain.title} / DOMAIN TEAM</span>
        <span>© 2025 / CHAPTER ACTIVE</span>
      </footer>
      <Modal
        kind={selectedMember ? "person" : null}
        data={selectedMember}
        close={() => setSelectedMember(null)}
      />
    </div>
  );
}
