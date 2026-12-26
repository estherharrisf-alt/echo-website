import type { MetadataRoute } from "next";
import { nav } from "@/content";
import { getSiteUrl } from "@/lib/site-mode";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map(([href]) => href), "/contact"].map((path) => ({ url: new URL(path, getSiteUrl()).toString() }));
}
