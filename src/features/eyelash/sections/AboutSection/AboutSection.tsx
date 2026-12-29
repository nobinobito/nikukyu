"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./AboutSection.module.css";

const aboutBackgroundSrc = "/eyelash/about/about-bg.webp";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const sectionElement = sectionRef.current;

    if (!sectionElement) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          setIsVisible(true);
          observer.disconnect();
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -14% 0px",
        threshold: 0.24,
      },
    );

    observer.observe(sectionElement);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.background} aria-hidden="true">
        {/* Temporary Figma asset URL until a local file is added under public/home/about/. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.backgroundImage} src={aboutBackgroundSrc} alt="" />
        <div className={styles.overlay}/>
      </div>

      <div className={styles.content}>
        <h2 id="about-title" className={styles.heading}>
          <span className={styles.headingLead}>A</span>
          <span className={styles.headingRest}>bout</span>
        </h2>

        <p className={`${styles.catchCopy} ${isVisible ? styles.revealVisible : ""}`}>ときどき出会える”特別な”にくきゅう</p>

        <div className={styles.body}>
          <p className={isVisible ? styles.revealVisible : ""}>
            いつもはヘアサロンとして、髪と心を整えるにくきゅう。
          </p>
          <p className={isVisible ? styles.revealVisible : ""}>
            限られた日だけ、目元の美しさを引き出すアイラッシュサロンになります。
          </p>
          <p className={isVisible ? styles.revealVisible : ""}>
            鏡を見るたびに、ちょっぴり嬉しい気持ちになれること。<br />
            そんな小さな幸せを大切にしたいと考えています。
          </p>
          <p className={isVisible ? styles.revealVisible : ""}>
            いつものにくきゅうと変わらない、ぬくもりのある貸し切り空間。<br />
            お一人おひとりの魅力にそっと寄り添いながら、目元も、心も、ふっと軽くなるようなひとときをお届けします。
          </p>
        </div>
      </div>
    </section>
  );
}
