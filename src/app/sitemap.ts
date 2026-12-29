import type { MetadataRoute } from "next";
import { eyelashUrl, siteUrl } from "./siteMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl.toString(),
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    { url: eyelashUrl },
  ];
}
