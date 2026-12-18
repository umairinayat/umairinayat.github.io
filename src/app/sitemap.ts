import type { MetadataRoute } from "next";
import { projectDetails } from "@/data/projectDetails";
import { siteConfig } from "@/data/siteConfig";

/** Built from the project data, so it only ever lists pages that exist. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, priority: 1 },
    { url: `${siteConfig.url}/projects/`, priority: 0.8 },
    ...projectDetails.map((d) => ({
      url: `${siteConfig.url}/projects/${d.id}/`,
      priority: 0.6,
    })),
  ];
}
