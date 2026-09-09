import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_ID,
  DEFAULT_OG_IMAGE,
  OFFICE_ADDRESS,
  SITE_URL,
} from "@/lib/site";

/* ===========================================
   BUSINESS TAX PLANNING  /business-tax-planning

   Service page for business owners who want
   ongoing tax planning and accounting support
   rather than a once-a-year return. Reuses the
   homepage section styling. Pricing is not
   restated here beyond the existing starting
   point shown on the homepage.
   =========================================== */

const PAGE_PATH = "/business-tax-planning";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = "Business Tax Planning for Business Owners | Nader Accountancy";
const PAGE_DESCRIPTION =
  "Year-round tax planning for business owners from a Torrance, CA CPA: bookkeeping review, quarterly projections, estimated payments, and coordinated returns.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    siteName: "Nader Accountancy",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

/* ===========================================
   STATIC CONTENT
   =========================================== */

const goodFit: ReadonlyArray<string> = [
  "You own and run a business, and taxes are something you deal with once a year instead of managing all year.",
  "You operate as a sole proprietor, single-member LLC, partnership, or S corporation and want one CPA handling the business side and your personal return together.",
  "You already run payroll, or you have an S corp and are not sure your owner salary has ever been reviewed.",
  "You want to know what to set aside for taxes each quarter instead of finding out in April.",
  "Your books exist, but nobody reviews them until tax time, so the numbers are never useful for decisions.",
  "You want a CPA you can reach during the year, not just a preparer you hear from in March.",
];

const services: ReadonlyArray<{
  title: string;
  description: string;
  icon: React.ReactNode;
}> = [
  {
    title: "Bookkeeping Review",
    description:
      "I review your books on an ongoing basis so the numbers we plan around are real. If the books are behind or miscategorized, cleanup comes first.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Quarterly Projections",
    description:
      "Each quarter I project your business and personal tax picture from year-to-date results, so you see where the year is heading while there is still time to act.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Estimated Payments",
    description:
      "I calculate your federal and state estimated payments, tell you the amounts and due dates, and adjust them as the year changes.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Business and Personal Return Coordination",
    description:
      "Your business return and personal return are prepared together, so income, deductions, and payments flow through correctly instead of being handled by two different people.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Entity Review",
    description:
      "I periodically review whether your sole proprietorship, LLC, or S corp still fits your income and how you operate, and walk you through the tradeoffs if a change makes sense.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "Payroll and Reasonable Compensation Coordination",
    description:
      "For S corp owners, I coordinate with your payroll provider on owner salary and document how your reasonable compensation was determined, so payroll and the tax return agree.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const recordsNeeded: ReadonlyArray<string> = [
  "Prior year business and personal tax returns",
  "Access to your bookkeeping software, or bank and credit card statements if you do not have books yet",
  "Access to your payroll provider, if you run payroll",
  "Entity documents, such as formation paperwork and your S corp election acceptance if you have one",
  "A rough picture of current-year income so the first projection is grounded in real numbers",
];

const faqs: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "Do I need to be in Torrance or California to work with you?",
    a: "No. The office is at 2800 Skypark Drive in Torrance, California, and I work with business owners across the United States through video meetings and a secure portal. California owners also get a CPA who deals with the FTB and California entity rules regularly.",
  },
  {
    q: "What if my books are behind or a mess?",
    a: "That is common, and it is where we start. Bookkeeping review begins with getting the books current and categorized correctly. Projections and estimated payments only work when the underlying numbers are right.",
  },
  {
    q: "Do you prepare both the business return and my personal return?",
    a: "Yes. Coordinating the two is a core part of the engagement. Business results flow to your personal return, so the same person should be looking at both.",
  },
  {
    q: "Do you handle payroll?",
    a: "I coordinate with your payroll provider on owner compensation and make sure payroll and the tax return line up. If you do not have payroll set up yet, we will talk through what you need on the call.",
  },
  {
    q: "Should my business be an S corp?",
    a: "It depends on your income, your state, how you pay yourself, and the added cost and administration that comes with an S corp. Entity review is part of the engagement, and I will show you the numbers for your situation rather than give a generic answer.",
  },
  {
    q: "What if I only need a tax return filed?",
    a: "This page is for owners who want ongoing planning and accounting support. If you just need a return prepared, tax return preparation is available on its own. The homepage lists that option.",
  },
  {
    q: "How much does this cost?",
    a: "Year-Round Tax Advisory starts at $600 per month. Final pricing depends on your entity, the state of your books, and whether payroll is involved. We confirm scope and pricing after the consultation.",
  },
  {
    q: "Do you guarantee tax savings?",
    a: "No. I build a compliant, proactive system and identify planning opportunities where the law actually supports them. Results depend on your facts and how the year unfolds.",
  },
];

/* ===========================================
   STRUCTURED DATA (JSON-LD)
   =========================================== */

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Business Tax Planning and Accounting Support",
  serviceType: "Business tax planning",
  description: PAGE_DESCRIPTION,
  url: PAGE_URL,
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "Country", name: "United States" },
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Business owners",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "What is included",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
      },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

/* ===========================================
   SHARED SUB-COMPONENTS
   =========================================== */

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`w-5 h-5 ${className}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

/* ===========================================
   PAGE
   =========================================== */

export default function BusinessTaxPlanningPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* ===== HERO ===== */}
      <section className="relative bg-gradient-navy overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-50" aria-hidden="true" />
        <div
          className="absolute top-20 right-10 w-72 h-72 bg-[var(--color-gold)]/10 rounded-full blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="animate-fade-in-up opacity-0 text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider mb-4">
                Ben Nader, CPA &nbsp;|&nbsp; {OFFICE_ADDRESS.addressLocality},{" "}
                California
              </p>

              <h1 className="animate-fade-in-up opacity-0 animation-delay-100 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6">
                Business Tax Planning and{" "}
                <span className="text-gradient-gold">
                  Accounting Support for Business Owners
                </span>
              </h1>

              <p className="animate-fade-in-up opacity-0 animation-delay-200 text-base sm:text-lg lg:text-xl text-gray-300 mb-5 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Ongoing tax planning, bookkeeping review, and coordinated
                business and personal tax preparation from a licensed CPA with
                a Master&apos;s in Taxation. One person looking at the whole
                picture, all year.
              </p>

              <p className="animate-fade-in-up opacity-0 animation-delay-200 text-sm sm:text-base text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Office in Torrance, California. Remote clients welcome across
                the United States.
              </p>

              <div className="animate-fade-in-up opacity-0 animation-delay-300 flex flex-col items-center lg:items-start gap-3">
                <Link
                  href="/contact"
                  data-gtm="business-hero-cta"
                  className="btn-primary text-base sm:text-lg px-8 py-4 inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[56px]"
                >
                  Book a Free Consult
                  <ArrowIcon />
                </Link>
                <p className="text-sm text-gray-400 max-w-md text-center lg:text-left">
                  30 minute call. We&apos;ll look at your business and decide
                  if this is the right fit.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="animate-fade-in-up opacity-0 animation-delay-200 relative w-full mx-auto max-w-[260px] sm:max-w-[320px] lg:max-w-none">
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-[var(--color-gold)]/30 via-transparent to-[var(--color-gold)]/10 rounded-3xl blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative aspect-square rounded-3xl overflow-hidden border border-[var(--color-gold)]/30 shadow-2xl bg-[var(--color-navy)]">
                  <Image
                    src="/images/ben-about-v2.jpg"
                    alt="Ben Nader, CPA, founder of Nader Accountancy."
                    fill
                    sizes="(max-width: 1024px) 60vw, 420px"
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHO THIS FITS ===== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Who This Fits
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-navy-deep)]">
              Built for Owners Who Want a CPA Involved All Year
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              This is for business owners who want ongoing tax planning and
              accounting support, not a return dropped off once a year.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {goodFit.map((item) => (
              <li
                key={item}
                className="flex items-start gap-4 p-5 rounded-xl bg-[var(--color-gray-50)] border border-gray-100"
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[var(--color-navy-deep)] flex items-center justify-center mt-0.5">
                  <CheckIcon className="!w-4 !h-4 text-[var(--color-gold)]" />
                </span>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-center text-sm sm:text-base text-gray-600">
            Content creator or influencer?{" "}
            <Link
              href="/creator-tax-cpa"
              data-gtm="business-creator-link"
              className="font-semibold text-[var(--color-navy-deep)] underline decoration-[var(--color-gold)] decoration-2 underline-offset-4 hover:text-[var(--color-gold-dark)] transition-colors"
            >
              See the creator tax services page.
            </Link>
          </p>
        </div>
      </section>

      {/* ===== WHAT IS INCLUDED ===== */}
      <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[var(--color-gray-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider">
              What Is Included
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-navy-deep)]">
              The Work I Actually Do for Business Owners
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Six pieces that work together. Each one depends on the others
              being done right.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {services.map((service) => (
              <div key={service.title} className="card p-6 sm:p-7 group">
                <div className="w-14 h-14 rounded-xl bg-[var(--color-navy-deep)] flex items-center justify-center text-[var(--color-gold)] mb-5 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--color-navy-deep)] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Year-Round Tax Advisory starts at $600/month. Final pricing depends
            on your situation.{" "}
            <Link
              href="/#services"
              className="font-semibold text-[var(--color-navy-deep)] underline decoration-[var(--color-gold)] decoration-2 underline-offset-4 hover:text-[var(--color-gold-dark)] transition-colors"
            >
              See all services and pricing.
            </Link>
          </p>
        </div>
      </section>

      {/* ===== HOW ONBOARDING WORKS ===== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <span className="text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider">
                How Onboarding Works
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-navy-deep)] mb-5">
                Simple to Start. I Take It From There.
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
                Once you have signed up, I request prior year information, as
                well as bookkeeping and payroll access, and I take it from
                there.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                We meet shortly after to discuss a plan and follow up on it
                throughout the year.
              </p>
              <Link
                href="/contact"
                data-gtm="business-onboarding-cta"
                className="btn-primary inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[56px]"
              >
                Book a Free Consult
                <ArrowIcon />
              </Link>
            </div>

            <div className="bg-[var(--color-navy-deep)] rounded-2xl p-7 sm:p-10">
              <h3 className="text-[var(--color-gold)] font-semibold text-sm uppercase tracking-wider mb-5">
                What I Will Ask For
              </h3>
              <ul className="space-y-3.5">
                {recordsNeeded.map((record) => (
                  <li
                    key={record}
                    className="flex items-start gap-3 text-gray-200 leading-relaxed text-sm sm:text-base"
                  >
                    <CheckIcon className="text-[var(--color-gold)] flex-shrink-0 mt-0.5" />
                    {record}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs sm:text-sm text-gray-400 leading-relaxed">
                If you do not have something on this list, that is fine. Tell
                me on the call and we will work with what you have.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW TO BOOK ===== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[var(--color-gray-50)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider">
            How to Book
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-navy-deep)] mb-5">
            Start With a Free 30 Minute Consultation
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-4">
            Pick a time on the contact page. Come ready to talk about your
            business, how it is structured, and where you are with taxes
            today. No documents needed for the first call.
          </p>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-8">
            If it is a fit, I will recommend the right level of support and
            explain what onboarding looks like. If it is not, I will tell you
            that too.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              href="/contact"
              data-gtm="business-book-cta"
              className="btn-primary inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[56px]"
            >
              Book a Free Consult
              <ArrowIcon />
            </Link>
            <Link
              href="/contact#strategy-session"
              data-gtm="business-strategy-cta"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[56px] py-3.5 px-6 rounded-lg font-semibold border-2 border-[var(--color-navy-deep)] text-[var(--color-navy-deep)] hover:bg-[var(--color-navy-deep)] hover:text-white transition-all duration-200"
            >
              Or Book a Paid Strategy Session
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-14">
            <span className="text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-navy-deep)]">
              Business Tax Planning Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-gray-200 bg-white overflow-hidden open:shadow-md transition-shadow"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-semibold text-[var(--color-navy-deep)] hover:bg-[var(--color-gray-50)] transition-colors">
                  <span className="text-base sm:text-lg leading-snug">{faq.q}</span>
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-gray-50)] group-open:bg-[var(--color-gold)] flex items-center justify-center transition-colors">
                    <svg
                      className="w-4 h-4 text-[var(--color-navy-deep)] transition-transform duration-200 group-open:rotate-45"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative py-16 sm:py-20 lg:py-24 bg-[var(--color-navy-deep)] overflow-hidden">
        <div className="absolute inset-0 pattern-bg opacity-30" aria-hidden="true" />
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-[var(--color-gold)]/10 rounded-full blur-3xl"
          aria-hidden="true"
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[var(--color-gold)] font-semibold text-xs sm:text-sm uppercase tracking-wider">
            Ready to Get Started?
          </span>
          <h2 className="mt-3 text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Run Your Business With the Tax Side Handled.
          </h2>
          <p className="text-base sm:text-lg text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
            Book a free 30 minute call. We&apos;ll look at your business, your
            entity, and your books, and decide together whether ongoing
            planning makes sense.
          </p>
          <div className="flex flex-col items-center gap-4">
            <Link
              href="/contact"
              data-gtm="business-final-cta"
              className="btn-primary text-base sm:text-lg px-8 py-4 inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[56px]"
            >
              Book a Free Consult
              <ArrowIcon />
            </Link>
            <p className="text-sm text-gray-400">
              Questions first?{" "}
              <Link
                href="/contact"
                className="text-[var(--color-gold)] hover:text-[var(--color-gold-light)] underline underline-offset-4 transition-colors"
              >
                Reach out through the contact page
              </Link>
              , or{" "}
              <Link
                href="/creator-tax-cpa"
                className="text-[var(--color-gold)] hover:text-[var(--color-gold-light)] underline underline-offset-4 transition-colors"
              >
                see creator services
              </Link>{" "}
              if you earn from content.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
