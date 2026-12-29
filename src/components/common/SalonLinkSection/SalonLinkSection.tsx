import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./SalonLinkSection.module.css";

const salons = {
  hair: {
    id: "hair-salon",
    heading: <><span>H</span>air <span>S</span>alon</>,
    tagline: "いつもの、にくきゅう",
    image: { src: "/home/hero/hero_main.png", width: 863, height: 1424 },
    href: "/",
    label: "びようしつをのぞいてみる",
  },
  eyelash: {
    id: "eyelash",
    heading: <><span>E</span>yelash <span>S</span>alon</>,
    tagline: "ときどき、まつげやさん",
    image: { src: "/eyelash/hero/hero_main.webp", width: 727, height: 1149 },
    href: "/eyelash",
    label: "まつげやさんをのぞいてみる",
  },
};

type Props = { destination: keyof typeof salons; children: ReactNode };

export function SalonLinkSection({ destination, children }: Props) {
  const { id, heading, tagline, image, href, label } = salons[destination];
  const titleId = `${id}-title`;

  return (
    <section id={id} className={styles.section} aria-labelledby={titleId}>
      <div className={styles.card}>
        <h2 id={titleId} className={styles.heading}>{heading}</h2>
        <p className={styles.tagline}>{tagline}</p>
        <Image {...image} alt="" sizes="116px" className={styles.illustration} />
        <div className={styles.body}>{children}</div>
        <Link className={styles.link} href={href}>
          {label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
