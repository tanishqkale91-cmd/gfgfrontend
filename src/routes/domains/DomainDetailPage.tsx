"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import SiteNav, { saveSiteTheme, useSiteTheme } from "@/components/site-nav/SiteNav";
import { domains, getDomain } from "./data";
import styles from "./Domains.module.css";

export default function DomainDetailPage({ slug }: { slug: string }) {
  const lightMode = useSiteTheme();
  const domain = getDomain(slug);
  const currentIndex = domains.findIndex((item) => item.slug === slug);
  const nextDomain = domains[(currentIndex + 1) % domains.length];

  useEffect(() => {
    document.documentElement.style.colorScheme = lightMode ? "light" : "dark";
    window.scrollTo(0, 0);
  }, [lightMode, slug]);

  if (!domain) {
    return <div className={`app ${styles.page}`}><SiteNav lightMode={lightMode} onThemeToggle={() => saveSiteTheme(!lightMode)} active="domains" /><main className={styles.notFound}><h1>DOMAIN NOT FOUND.</h1><Link href="/domains">← BACK TO DOMAINS</Link></main></div>;
  }

  return (
    <div className={`app ${styles.page} ${lightMode ? "theme-light" : "theme-dark"}`}>
      <SiteNav lightMode={lightMode} onThemeToggle={() => saveSiteTheme(!lightMode)} active="domains" />
      <main className={styles.detail}>
        <Link className="domain-back-link" href="/domains">← ALL DOMAINS</Link>
        <section className={styles.detailHero}>
          <div className={styles.detailCopy}>
            <span className={styles.eyebrow}>DOMAIN_{domain.number} / GFG RBU</span>
            <h1>{domain.name}<em>.</em></h1>
            <p>{domain.intro}</p>
            <div className={styles.focusList}>{domain.focus.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
          <div className={styles.heroImage}><Image src={domain.image} alt={`${domain.name} domain artwork`} fill priority sizes="(max-width: 800px) 100vw, 50vw" /></div>
        </section>
        <section className={styles.membersSection}>
          <div className={styles.galleryHeading}>
            <div><span className={styles.eyebrow}>MEET THE BUILDERS / {domain.code}</span><h2>THE PEOPLE <em>BEHIND IT.</em></h2></div>
            <span>{String(domain.members.length).padStart(2, "0")} / MEMBERS</span>
          </div>
          <div className={styles.memberGrid}>
            {domain.members.map((member, index) => (
              <article className={styles.memberCard} key={`${domain.slug}-${member.name}`}>
                <div className={styles.memberPhoto}>
                  {member.image ? (
                    // Member photos are optional; add them under public/assets/team/.
                    <Image src={member.image} alt={member.name} fill sizes="(max-width: 700px) 100vw, 33vw" />
                  ) : (
                    <span className={styles.memberInitials}>{member.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
                  )}
                  <span className={styles.memberIndex}>0{index + 1}</span>
                  <span className={styles.memberLevel}>LVL {member.level}</span>
                </div>
                <div className={styles.memberInfo}>
                  <span className={styles.memberCourse}>{member.course}</span>
                  <h3>{member.name}</h3>
                  <p className={styles.memberRole}>{member.role}</p>
                  <p className={styles.memberStack}>{member.stack}</p>
                  <div className={styles.memberStats}><span>CONTRIBUTIONS</span><strong>{member.contributions}</strong></div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.gallerySection}>
          <div className={styles.galleryHeading}><div><span className={styles.eyebrow}>A CLOSER LOOK</span><h2>INSIDE THE <em>DOMAIN.</em></h2></div><span>01 — 03 / GALLERY</span></div>
          <div className={styles.galleryGrid}>
            {domain.gallery.map((item, index) => (
              <article className={styles.galleryCard} key={`${domain.slug}-${index}`}>
                <div className={styles.galleryImage}><Image src={item.image} alt={`${domain.name}: ${item.title}`} fill sizes="(max-width: 700px) 100vw, 33vw" /><span>0{index + 1}</span></div>
                <h3>{item.title}</h3><p>{item.caption}</p>
              </article>
            ))}
          </div>
        </section>
        <Link className={styles.nextDomain} href={`/domains/${nextDomain.slug}`}><span>NEXT DOMAIN / {nextDomain.number}</span><strong>{nextDomain.name} ↗</strong></Link>
      </main>
      <footer className={styles.footer}><span>GFG // CAMPUS BODY RBU</span><Link href="/domains">EXPLORE ALL DOMAINS ↗</Link><span>© 2026</span></footer>
    </div>
  );
}
