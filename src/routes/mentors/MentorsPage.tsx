"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import SiteNav, { saveSiteTheme, useSiteTheme } from "@/components/site-nav/SiteNav";

const mentors = [
  { name: "Aarav Sharma", domain: "Web Development", note: "Full-stack & community builds", image: "/assets/mentors/placeholder.svg" },
  { name: "Priya Nair", domain: "Competitive Programming", note: "DSA, contests & problem solving", image: "/assets/mentors/placeholder.svg" },
  { name: "Rohan Mehta", domain: "AI / ML", note: "Applied ML & research projects", image: "/assets/mentors/placeholder.svg" },
  { name: "Sneha Kulkarni", domain: "App Development", note: "Mobile products & UI craft", image: "/assets/mentors/placeholder.svg" },
  { name: "Aditya Verma", domain: "Cloud & DevOps", note: "Deployment, infra & automation", image: "/assets/mentors/placeholder.svg" },
  { name: "Ishita Deshmukh", domain: "Design & Content", note: "Brand, visuals & storytelling", image: "/assets/mentors/placeholder.svg" },
];

export default function MentorsPage() {
  const lightMode = useSiteTheme();

  useEffect(() => {
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
    window.scrollTo(0, 0);
  }, [lightMode]);

  return (
    <div className={`app mentors-page ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav lightMode={lightMode} onThemeToggle={() => saveSiteTheme(!lightMode)} active="mentors" />
      <main>
        <section className="mentors-catalog" aria-label="Chapter mentors">
          <Link className="domain-back-link" href="/#home">
            <span aria-hidden="true">←</span> BACK HOME
          </Link>

          <header className="mentors-page-title">
            <div className="section-kicker">
              <span>02</span>
              <span>MENTORS</span>
            </div>
            <h1 className="mentors-page-heading">
              THE
              <br />
              <i>MENTORS.</i>
            </h1>
          </header>

          <div className="mentors-grid">
            {mentors.map((mentor, index) => (
              <article className="mentor-card" key={mentor.name}>
                <div className="mentor-card-top">
                  <span className="mentor-index">MENTOR_{String(index + 1).padStart(2, "0")}</span>
                  <span className="mentor-domain">{mentor.domain}</span>
                </div>
                <div className="mentor-photo">
                  <Image
                    src={mentor.image}
                    alt={`${mentor.name} photo placeholder`}
                    fill
                    unoptimized
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                </div>
                <h3 className="mentor-name">{mentor.name}</h3>
                <p className="mentor-note">{mentor.note}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="mentors-footer">
        <span>GFG // COLLEGE CHAPTER</span>
        <span>MENTORS / CHAPTER GUIDES</span>
        <span>© 2025 / CHAPTER ACTIVE</span>
      </footer>
    </div>
  );
}
