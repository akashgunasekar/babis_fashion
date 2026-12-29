import { PRODUCTS } from "@/data/products";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/categories", "/about", "/contact", "/shipping", "/returns", "/privacy", ...PRODUCTS.map(p => "/products/" + p.slug)];
  return routes.map((route) => ({
    url: `${siteConfig.url}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" || route === "/categories" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/categories" ? 0.9 : 0.7,
  }));
}
