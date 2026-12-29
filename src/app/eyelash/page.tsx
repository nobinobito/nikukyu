import type { Metadata } from "next";
import { EyelashPage } from "@/features/eyelash/EyelashPage";
import {
  eyelashDescription as description,
  eyelashTitle as title,
  eyelashUrl as url,
  siteName,
  siteUrl,
} from "../siteMetadata";

const shareImage = {
  url: "/eyelash/og/nikukyu-eyelash.png",
  width: 1200,
  height: 630,
  alt: "hair salon にくきゅう｜ときどき、まつげやさん。1席だけの貸し切りアイラッシュサロン",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName,
    locale: "ja_JP",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "にくきゅうのまつ毛エクステ・眉毛ケア・フットケア",
  url,
  description,
  provider: { "@type": "HairSalon", name: siteName, url: siteUrl.toString() },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <EyelashPage />
    </>
  );
}
