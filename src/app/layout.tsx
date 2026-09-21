import type { Metadata } from "next";
import Script from "next/script";
import { barlowCondensed, shirokuma } from "./fonts";
import "./globals.css";
import React from "react";
import {
  addressLocality,
  addressRegion,
  businessHolidayText,
  businessHoursText,
  ogImagePath,
  postalCode,
  reservationUrl,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  streetAddress,
} from "./siteMetadata";

const googleAnalyticsId = "G-7YSTDQF6ZF";
const metaPixelId = "1863253464467871";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  manifest: "/manifest.webmanifest",
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: ogImagePath,
        width: 1200,
        height: 630,
        alt: "hair salon にくきゅう",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImagePath],
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: siteName,
    description: `${siteDescription} 営業時間 ${businessHoursText} / ${businessHolidayText}。`,
    url: siteUrl.toString(),
    image: new URL(ogImagePath, siteUrl).toString(),
    address: {
      "@type": "PostalAddress",
      postalCode,
      addressRegion,
      addressLocality,
      streetAddress,
      addressCountry: "JP",
    },
    areaServed: {
      "@type": "City",
      name: "墨田区",
    },
    makesOffer: {
      "@type": "Offer",
      url: reservationUrl,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <html lang="ja">
    <body
      className={`${barlowCondensed.variable} ${shirokuma.variable}`}
    >
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
      strategy="afterInteractive"
    />
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${googleAnalyticsId}');
      `}
    </Script>
    <Script id="meta-pixel" strategy="beforeInteractive">
      {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${metaPixelId}');
        fbq('track', 'PageView');
      `}
    </Script>
    <noscript>
      {/* Meta Pixel requires a plain tracking image when JavaScript is unavailable. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        height="1"
        width="1"
        style={{ display: "none" }}
        src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
      />
    </noscript>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessJsonLd),
      }}
    />
    {children}
    </body>
    </html>
  );
}
