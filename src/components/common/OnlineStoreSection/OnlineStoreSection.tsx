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
          <div className={styles.registration}>
            <h4>はじめての方へ</h4>
            <details className={styles.guide} name="registration">
              <summary>LINEから登録する</summary>
              <ol>
                <li>BEAUTY CITYの公式LINEアカウントを友だちに追加します。</li>
                <li>トーク画面下のメニューで「マイサロン登録」をタップし、店頭でお知らせしたサロンIDを入力します。</li>
                <li>トークに届いたリンクを開き、新規会員登録をします。</li>
              </ol>
              <a href="https://lin.ee/tI7dPCTd" target="_blank" rel="noopener noreferrer">
                BEAUTY CITYを友だち追加 ↗
              </a>
            </details>
            <details className={styles.guide} name="registration">
              <summary>Webから登録する</summary>
              <ol>
                <li>
                  <a href="https://salon.beauty-city.jp/bc/shop/interim/index.html" target="_blank" rel="noopener noreferrer">
                    新規会員登録はこちら（無料） ↗
                  </a>
                </li>
                <li>ログイン後、マイページでにくきゅうを「マイサロン」に登録します。</li>
              </ol>
              <a href="https://salon.beauty-city.jp/bc/shop/guide/index.html" target="_blank" rel="noopener noreferrer">
                公式ご利用ガイドを見る ↗
              </a>
            </details>
          </div>
          <p>登録がお済みの方は、BEAUTY CITYにログインし、お好きな商品をカートに入れてご注文ください。</p>
          <a className={styles.shop} href="https://salon.beauty-city.jp/bc/shop/" target="_blank" rel="noopener noreferrer">
            BEAUTY CITYへ <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
