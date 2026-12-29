import { HomePage } from "@/features/home/HomePage";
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
  siteUrl,
  streetAddress,
} from "./siteMetadata";

export default function Page() {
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <HomePage />
    </>
  );
}
