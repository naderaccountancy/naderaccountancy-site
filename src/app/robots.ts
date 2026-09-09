import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* ===========================================
   ROBOTS

   /creator-tax-booked is intentionally NOT
   disallowed here. It carries a noindex meta
   robots tag, and crawlers must be able to fetch
   the page to read that instruction.
   =========================================== */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
