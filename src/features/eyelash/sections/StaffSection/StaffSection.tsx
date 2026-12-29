import Image from "next/image";
import styles from "./StaffSection.module.css";

export function StaffSection() {
  return (
    <section id="staff" className={styles.section} aria-labelledby="staff-title">
      <header className={styles.header}>
        <div>
          <h2 id="staff-title" className={styles.heading}>Staff</h2>
          <p className={styles.subheading}>施術者紹介</p>
        </div>
        <Image
          src="/eyelash/hero/hero_main.webp"
          alt=""
          width={727}
          height={1149}
          sizes="(max-width: 430px) calc(80vw - 32px), 312px"
          className={styles.illustration}
        />
      </header>
      <div className={styles.body}>
        <p>
          こんにちは、にくきゅうのアイリストです。<br />
          まつ毛・眉毛・フットケア（爪周り）を担当いたします。
        </p>
        <p>
          技術の提供はもちろんのこと、日々の<span className={styles.quote}>“なんか良い感じじゃない？”</span>のお手伝いをさせていただけたら、とてもうれしく思います。
        </p>
        <p>性別に区切ることなく、今更聞けないスキンケア、痛いけどやり過ごしている巻き爪など、話す機会をもちづらいお話を、隠さずにお聞かせください。</p>
      </div>
    </section>
  );
}
