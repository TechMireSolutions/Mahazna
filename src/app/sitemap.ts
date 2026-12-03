import type { MetadataRoute } from "next";
import { company } from "@/data/mahaznaData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about/", "/products/", "/services/", "/suppliers/", "/team/", "/contact/"];
  const lastModified = new Date();
  return routes.map((route) => ({
    url: `${company.url}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
