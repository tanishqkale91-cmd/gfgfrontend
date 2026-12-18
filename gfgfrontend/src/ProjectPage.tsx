import { useEffect, useState } from "react";
import { SiteNav } from "./App";
import type { ProjectDetail } from "./projectData";

export default function ProjectPage({ project }: { project: ProjectDetail }) {
  const [lightMode, setLightMode] = useState(() => {
    const saved = localStorage.getItem("gfg-theme");
    return saved ? saved === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [project.slug]);

  useEffect(() => {
    localStorage.setItem("gfg-theme", lightMode ? "light" : "dark");
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
  }, [lightMode]);

  const metrics = [
    ["STATUS", `${project.status}% SHIPPED`],
    ["COMMITS", String(project.commits)],
    ["CONTRIBUTORS", String(project.people)],
    ["STACK", project.stack.join(" / ")],
  ];

  return (
    <div className={`app project-detail-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav activeSection="builds" lightMode={lightMode} setLightMode={setLightMode} />
      <main>
        <article className="project-detail">
          <a className="domain-back-link" href="/#builds">
            <span aria-hidden="true">←</span> BACK TO BUILDS
          </a>

          <header className="project-detail-header">
            <span>PROJECT_{project.id} / BUILD RECORD</span>
            <h1>{project.name}</h1>
            <p>{project.description}</p>
          </header>

          <section className="project-metrics" aria-label="Project information">
            {metrics.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </section>

          <section className="project-detail-stage">
            <div className="project-detail-preview" aria-hidden="true">
              <div className="mock-window">
                <div />
                <div className="mock-title">{project.name.split(" ")[0]}</div>
                <div className="mock-grid">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <i key={index} />
                  ))}
                </div>
              </div>
              <div className="project-cycle">
                IDEA <span>→</span> BUILD <span>→</span> BUG <span>→</span> FIX <span>→</span> SHIP
              </div>
            </div>
            <div className="project-detail-progress">
              <span>SHIP STATUS / CURRENT BUILD</span>
              <strong>{project.status}%</strong>
              <div className="status-track">
                <span style={{ width: `${project.status}%` }} />
              </div>
              <p>{project.description}</p>
            </div>
          </section>

          <section className="project-detail-notes">
            <span>PROJECT FILE / FULL RECORD</span>
            <div>
              <h2>THE PROBLEM</h2>
              <p>{project.problem}</p>
              <h2>THE BUILD</h2>
              <p>{project.build}</p>
              <h2>THE OUTCOME</h2>
              <p>{project.outcome}</p>
            </div>
          </section>
        </article>
      </main>
      <footer>
        <span className="text-[20px]">GFG // COLLEGE CHAPTER</span>
        <span className="text-[20px]">PROJECT_{project.id} / BUILD RECORD</span>
        <span className="text-[20px]">© 2025 / CHAPTER ACTIVE</span>
      </footer>
    </div>
  );
}
