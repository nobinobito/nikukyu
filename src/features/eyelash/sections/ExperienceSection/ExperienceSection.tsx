"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./ExperienceSection.module.css";

const pawIconSrc = "/home/experience/pow.svg";
const dogSrc = "/home/experience/dog.svg";

const experienceSteps = [
  {
    title: "ご来店",
    body: [
      "完全マンツーマンのプライベート空間で、周りを気にせずゆったりとお過ごしいただけます。",
    ],
  },
  {
    title: "カウンセリングと状態チェック",
    body: [
      "お好みのデザインやお悩み、普段のメイクやライフスタイルについて丁寧にお伺いします。",
      "自まつ毛の状態や目元の特徴を確認しながら、なりたいイメージを一緒に共有していきます。",
    ],
  },
  {
    title: "施術",
    body: [
      "お一人おひとりの状態やご希望に合わせて、丁寧に施術を進めていきます。",
      "目を閉じて、日々の忙しさを少し忘れながら、ゆったりとおくつろぎください。",
    ],
  },
  {
    title: "仕上がりの確認とアフターケア",
    body: [
      "仕上がりを一緒に確認し、日々のお手入れ方法や美しい目元を保つためのポイントをお伝えします。",
      "ご自宅でも無理なく美容を楽しんでいただけるよう、サポートいたします。",
    ],
  },
  {
    title: "施術後のひととき",
    body: [
      "施術後は、ほっとひと息つける時間をご用意しています。",
      "慌ただしく終わるのではなく、最後まで心地よくお過ごしいただけるよう、余韻まで大切にしています。",
    ],
  },
] as const;

export function ExperienceSection() {
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const [showBark, setShowBark] = useState(false);
  const [barkSeed, setBarkSeed] = useState(0);

  const triggerBark = () => {
    setShowBark(false);
    setBarkSeed((currentSeed) => currentSeed + 1);
    window.setTimeout(() => {
      setShowBark(true);
    }, 0);
  };

  useEffect(() => {
    const stepElements = stepRefs.current.filter((step): step is HTMLElement => step !== null);

    if (stepElements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const stepIndex = Number(entry.target.getAttribute("data-step-index"));

          setVisibleSteps((currentVisibleSteps) => {
            if (currentVisibleSteps.includes(stepIndex)) {
              return currentVisibleSteps;
            }

            triggerBark();

            return [...currentVisibleSteps, stepIndex];
          });

          observer.unobserve(entry.target);
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.3,
      },
    );

    stepElements.forEach((stepElement) => {
      observer.observe(stepElement);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!showBark) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setShowBark(false);
    }, 1200);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [showBark, barkSeed]);

  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="experience-title" className={styles.heading}>
            <span className={styles.headingLead}>E</span>
            <span className={styles.headingRest}>xperience</span>
          </h2>
          <p className={styles.subheading}>にくきゅうでの過ごし方</p>
        </header>

        <div className={styles.timeline}>
          {experienceSteps.map((step, index) => (
            <article
              key={step.title}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
              data-step-index={index}
              className={`${styles.step} ${visibleSteps.includes(index) ? styles.stepVisible : ""}`}
            >
              <div className={styles.markerColumn} aria-hidden="true">
                {/* Temporary Figma asset URLs until local files are added under public/home/experience/. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.markerIcon} src={pawIconSrc} alt="" />
                <span className={styles.markerLine}/>
              </div>

              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <div className={styles.stepBody}>
                  {step.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.illustrationWrap} aria-hidden="true">
          <button type="button" className={styles.illustrationButton} onClick={triggerBark} aria-label="わんこがわんわんと鳴く">
            <img className={`${styles.illustration} ${showBark ? styles.illustrationBarking : ""}`} src={dogSrc} alt="" aria-hidden="true" />
          </button>
          {showBark ? (
            <span key={`bark-${barkSeed}`} aria-hidden="true" className={styles.barkText}>わん、わん！</span>
          ) : null}
        </div>
      </div>
    </section>
  );
}
