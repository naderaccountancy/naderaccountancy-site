/* ===========================================
   SITE CONFIG

   Single source of truth for the production
   origin, business identity, office address,
   and verified social profiles. Import from here
   instead of hard-coding URLs or address strings
   so canonicals, sitemap, structured data, and
   visible copy stay in sync.

   Domain note: Vercel serves the site on
   www.naderaccountancy.com and redirects the
   bare apex to www. Keep SITE_URL matching the
   primary domain configured in Vercel.
   =========================================== */

export const SITE_URL = "https://www.naderaccountancy.com";

export const SITE_NAME = "Nader Accountancy";

export const CONTACT_EMAIL = "ben@naderaccountancy.com";

/** Business phone as shown on the Google Business Profile. */
export const PHONE_DISPLAY = "(310) 879-3663";
/** E.164 form for tel: links and structured data. */
export const PHONE_E164 = "+13108793663";
export const PHONE_TEL_HREF = `tel:${PHONE_E164}`;

export const OFFICE_ADDRESS = {
  streetAddress: "2800 Skypark Drive",
  addressLocality: "Torrance",
  addressRegion: "CA",
  postalCode: "90505",
  addressCountry: "US",
} as const;

/** Single-line address for footers, contact page, and alt text. */
export const OFFICE_ADDRESS_LINE = `${OFFICE_ADDRESS.streetAddress}, ${OFFICE_ADDRESS.addressLocality}, ${OFFICE_ADDRESS.addressRegion} ${OFFICE_ADDRESS.postalCode}`;

/** Google Maps directions deep link built from the supplied address only. */
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  OFFICE_ADDRESS_LINE
)}`;

/** Verified public profiles for the business. */
export const SOCIAL_PROFILES = {
  youtube: "https://www.youtube.com/@NaderAccountancy",
  instagram: "https://www.instagram.com/naderaccountancy/",
  tiktok: "https://www.tiktok.com/@naderaccountancy",
  linkedin: "https://www.linkedin.com/company/naderaccountancy-pc/",
} as const;

/** All business profiles, used for the AccountingService sameAs array. */
export const BUSINESS_SOCIAL_URLS: ReadonlyArray<string> = Object.values(SOCIAL_PROFILES);

/**
 * Profiles referenced from the founder Person entity. The @NaderAccountancy
 * channels are where Ben publishes personally; the company LinkedIn page is a
 * business entity and is intentionally excluded here.
 */
export const FOUNDER_SOCIAL_URLS: ReadonlyArray<string> = [
  SOCIAL_PROFILES.youtube,
  SOCIAL_PROFILES.instagram,
  SOCIAL_PROFILES.tiktok,
];

/** Stable identifier for the business entity in JSON-LD. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Stable identifier for Ben as a Person in JSON-LD. */
export const FOUNDER_ID = `${SITE_URL}/#ben-nader`;

export const CALENDLY_URLS = {
  general: "https://calendly.com/ben-naderaccountancy/new-meeting",
  creator: "https://calendly.com/ben-naderaccountancy/tax-planning-advisory-call-clone",
} as const;

/** Default social share image (1200x630). Lives at /public/og-image.jpg. */
export const DEFAULT_OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Nader Accountancy. Tax planning for business owners and content creators. Torrance, CA.",
} as const;

/**
 * AccountingService entity for the practice. Every field here is backed by
 * visible site content. Hours, ratings, and reviews are intentionally omitted
 * until they are supplied and displayed on the site.
 */
export function buildAccountingServiceJsonLd(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    telephone: PHONE_E164,
    image: `${SITE_URL}/images/ben-headshot-v2.jpg`,
    logo: `${SITE_URL}/apple-touch-icon.png`,
    description,
    address: {
      "@type": "PostalAddress",
      ...OFFICE_ADDRESS,
    },
    hasMap: DIRECTIONS_URL,
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Ben Nader",
      jobTitle: "Certified Public Accountant",
      worksFor: { "@id": BUSINESS_ID },
      sameAs: FOUNDER_SOCIAL_URLS,
    },
    sameAs: BUSINESS_SOCIAL_URLS,
    knowsAbout: [
      "Tax planning",
      "Bookkeeping",
      "Tax preparation",
      "S corporation advisory",
    ],
  };
}
