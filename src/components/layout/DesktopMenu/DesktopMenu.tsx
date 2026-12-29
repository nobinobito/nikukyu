"use client";

import { useEffect, useState } from "react";
import { instagramLink, siteNavigationItems } from "../siteNavigation";
import styles from "./DesktopMenu.module.css";

export function DesktopMenu() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const sections = siteNavigationItems.map(({ href }) => document.querySelector(href));

    function updateCurrent() {
      if (!desktop.matches) return;
      const marker = Math.max(90, window.innerHeight * 0.3);
      const active = sections.findLast(section =>
        section && section.getBoundingClientRect().top <= marker
      );
      setCurrent(active ? "#" + active.id : "");
    }

    const observer = new ResizeObserver(updateCurrent);
    sections.forEach(section => {
      if (section) observer.observe(section);
    });
    updateCurrent();
    window.addEventListener("scroll", updateCurrent, { passive: true });
    window.addEventListener("resize", updateCurrent);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateCurrent);
      window.removeEventListener("resize", updateCurrent);
    };
  }, []);

  return (
    <aside className={styles.wrap} aria-label="PC site menu">
      <nav className={styles.nav} aria-label="サイトメニュー">
        {siteNavigationItems.map((item) => (
          <a key={item.href} className={styles.link} href={item.href}
             aria-current={current === item.href ? "location" : undefined}>
            <span className={styles.linkLabel}>{item.label}</span>
            <span className={styles.linkSubLabel}>{item.sublabel}</span>
          </a>
        ))}
      </nav>

      <a className={styles.followLink} href={instagramLink} target="_blank" rel="noreferrer">
        <span>Follow us</span>
        <span className={styles.followIcon} aria-hidden="true">
          <svg viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.75" y="0.75" width="23.5" height="23.5" rx="5.25" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12.5" cy="12.5" r="4.25" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="18.2" cy="6.9" r="1.2" fill="currentColor" />
          </svg>
        </span>
      </a>
    </aside>
  );
}
