import type { MetadataRoute } from "next";
import { projects } from "@/config/projects";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/work",
    ...projects.map((project) => `/work/${project.slug}`),
    "/about",
    "/contact",
    "/privacy",
  ];
  return paths.map((path) => ({ url: `${siteConfig.url}${path}` }));
}
