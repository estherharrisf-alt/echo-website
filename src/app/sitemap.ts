import type { MetadataRoute } from "next";
import { getNav } from "@/content";
import { getSiteUrl } from "@/lib/site-mode";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...getNav().map((n) => n.href), "/contact"].map((path) => ({ url: new URL(path, getSiteUrl()).toString() }));
}
