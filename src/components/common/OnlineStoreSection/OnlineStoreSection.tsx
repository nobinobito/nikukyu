import styles from "./OnlineStoreSection.module.css";

import { SalonIdCat } from "./SalonIdCat";

export function OnlineStoreSection() {
  return (
    <section id="online-store" className={styles.section} aria-labelledby="online-store-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="online-store-title" className={styles.heading}>
            <span className={styles.headingLead}>O</span>
            <span className={styles.headingRest}>nline </span>
            <span className={styles.headingLead}>S</span>
            <span className={styles.headingRest}>tore</span>
          </h2>
          <p className={styles.subheading}>オンラインショップ</p>
        </header>

        <SalonIdCat />

        <div className={styles.body}>
          <h3>サロンでの心地よさを、<span className={styles.ending}>ご自宅でも</span></h3>
          <p>にくきゅうで取り扱うサロン専売品を、会員制オンラインストア「BEAUTY CITY」でご購入いただけます。</p>
          <div className={styles.notice}>
            <strong>ご購入にはサロンIDが必要です</strong>
            <p>にくきゅうのサロンIDは、ご来店いただいたお客様に店頭でお知らせしています。</p>
          </div>
          <details className={styles.guide}>
            <summary>はじめての方へ　ご購入の流れ</summary>
            <ol>
              <li>店頭でカウンセリングを受け、登録カードとサロンIDをお受け取りください。</li>
              <li>カードの二次元コードから、BEAUTY CITYに無料会員登録します。</li>
              <li>ログイン後、マイページでにくきゅうを「マイサロン」に登録します。</li>
              <li>お好きな商品をカートに入れ、ご注文手続きへお進みください。</li>
            </ol>
            <a href="https://salon.beauty-city.jp/bc/shop/guide/index.html" target="_blank" rel="noopener noreferrer">
              公式ご利用ガイドを見る ↗
            </a>
          </details>
          <a className={styles.shop} href="https://salon.beauty-city.jp/bc/shop/" target="_blank" rel="noopener noreferrer">
            BEAUTY CITYへ <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
