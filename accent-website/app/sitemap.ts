import type { MetadataRoute } from "next";
import { services } from "@/data/services";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://accnet.az";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/haqqimizda",
    "/portfolio",
    "/xidmetler",
    "/blog",
  ];

  const serviceRoutes = services.map(service => `/xidmetler/${service.slug}`);

  // Projects and blog posts could also be dynamic if data exists
  // For now we add what we have
  const allRoutes = [...staticRoutes, ...serviceRoutes];

  return allRoutes.map((path) => ({
    url: new URL(path || "/", siteUrl).toString(),
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
