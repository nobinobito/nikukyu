import styles from "./HeroSection.module.css";
import { Hero } from "./Hero";

export function HeroSection() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <h1 id="hero-title" className={styles.logo}>
          <span className={styles.logoSub}>hair salon</span>
          <span className={styles.logoMain}>にくきゅう</span>
          <span className={styles.logoSub}>ときどき、まつげやさん</span>
        </h1>

        <Hero />

        <p className={styles.copy}>
          <span>1席だけの</span>
          <span>貸し切りアイラッシュサロン</span>
          <span>にんげんのまつげやさんです</span>
        </p>

        <div className={styles.scrollGuide} aria-hidden="true">
          <span className={styles.scrollText}>Scroll</span>
          <span className={styles.scrollLine}/>
        </div>
      </div>
    </section>
  );
}
