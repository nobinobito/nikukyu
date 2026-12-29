import Image from "next/image";

import styles from "./MenuSection.module.css";

const reservationUrl = "https://rwg.kanzashi.com/l/4N01267bVsd/hair";

export function MenuSection() {
  return (
    <section id="menu" className={styles.section} aria-labelledby="menu-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="menu-title" className={styles.heading}>
            <span className={styles.headingLead}>M</span>
            <span className={styles.headingRest}>enu</span>
          </h2>
          <p className={styles.subheading}>メニューについて</p>
        </header>

        <article className={styles.message}>
          <h3 className={styles.menuTitle}>まつ毛エクステ</h3>
          <div className={styles.body}>
            <p>にくきゅうでは、自まつ毛1本に対して、1本のエクステを丁寧に装着するシングルラッシュを採用しています。</p>
            <p>エクステの太さ、本数を調整することで、ナチュラルな目元から華やかな目元まで、お好みに合わせたデザインをお楽しみいただけます。</p>
            <p>自まつ毛の状態を大切にしながら、目元の特徴や普段のメイクに合わせて、あなたらしい仕上がりをご提案します。</p>
            <p className={styles.closing}>鏡を見るたびにちょっぴり嬉しくなるような<br/>あなたらしい目元へ</p>
          </div>
          <Image
            className={styles.menuImage}
            src="/eyelash/menu/eyelash.webp"
            alt="長いまつ毛が映える、目を閉じた女性のイラスト"
            width={1280}
            height={1238}
            sizes="(max-width: 430px) calc(80vw - 32px), 312px"
          />
        </article>

        <article className={styles.message}>
          <h3 className={styles.menuTitle}>眉毛と足元のケア</h3>
          <div className={styles.body}>
            <p>にくきゅうでは、まつ毛エクステのほかに、眉毛のお手入れや、足の爪まわりを整えるフットケアもご用意しています。</p>
            <p>
              お顔の印象をやさしく引き立てる眉毛。<br />
              普段はなかなか手をかけられない足元。
            </p>
            <p>朝、眉を描くときも、お風呂上がりにふと素足を眺めるときも。日々の何気ないひとコマに、心地よさを感じていただけたら幸いです。</p>
            <p className={styles.closing}>自分自身をいたわるひとときとして<br/>ぜひお気軽にご相談ください</p>
          </div>
        </article>

        <div className={styles.reservationGuide}>
          <p>具体的なメニュー内容・料金・施術時間につきましては、下記の予約ページよりご確認ください。</p>
          <a className={styles.reservationLink} href={reservationUrl} target="_blank" rel="noreferrer">
            予約ページで詳細を見る
          </a>
        </div>
      </div>
    </section>
  );
}
