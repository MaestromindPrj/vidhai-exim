import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://vidhaiexim.com";

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
