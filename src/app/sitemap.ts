import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* ===========================================
   SITEMAP

   Only indexable pages belong here. The Calendly
   confirmation page (/creator-tax-booked) is
   noindex and intentionally excluded.

   lastModified reflects the last meaningful
   content change to each page, not the build
   time. Update the date when you change a page.
   =========================================== */

type SitemapEntry = {
  path: string;
  lastModified: string; // YYYY-MM-DD
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const PAGES: ReadonlyArray<SitemapEntry> = [
  {
    path: "/",
    lastModified: "2026-09-09",
    changeFrequency: "monthly",
    priority: 1,
  },
  {
    path: "/business-tax-planning",
    lastModified: "2026-09-09",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/creator-tax-cpa",
    lastModified: "2026-09-09",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/contact",
    lastModified: "2026-09-09",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/privacy",
    lastModified: "2026-08-02",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: page.path === "/" ? SITE_URL : `${SITE_URL}${page.path}`,
    lastModified: new Date(`${page.lastModified}T00:00:00Z`),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
