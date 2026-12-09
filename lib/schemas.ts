/**
 * Centralized JSON-LD structured data generators for SEO.
 *
 * Usage: import the schema you need and render it inside a
 * `<script type="application/ld+json">` tag.
 */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  "https://www.trixode-studios.com"

/* ------------------------------------------------------------------ */
/*  ProfessionalService  (replaces the old bare Organization)          */
/* ------------------------------------------------------------------ */

export const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#organization`,
  name: "Trixode Studios",
  legalName: "Trixode-Studios Inc.",
  url: siteUrl,
  logo: new URL("/logo.png", siteUrl).toString(),
  image: new URL("/logo.png", siteUrl).toString(),
  description:
    "Trixode Studios builds AI agent products, including Morphika, secure shared memory for personal AI agents, and designs websites, brands and product interfaces. Based in Victoria, BC, Canada.",
  slogan: "Same curiosity. Different directions.",
  email: "hello@trixode.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Victoria",
    addressRegion: "BC",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 48.4284,
    longitude: -123.3656,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Victoria",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "British Columbia",
      },
    },
    {
      "@type": "City",
      name: "Vancouver",
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "British Columbia",
      },
    },
    {
      "@type": "AdministrativeArea",
      name: "British Columbia",
      containedInPlace: {
        "@type": "Country",
        name: "Canada",
      },
    },
  ],
  knowsAbout: [
    "AI agents",
    "Agent memory",
    "Model Context Protocol (MCP)",
    "Human-in-the-loop approval",
    "AI agent security",
    "iOS and macOS apps",
    "Web design",
    "Brand identity",
    "3D and WebGL",
  ],
  founder: {
    "@type": "Person",
    "@id": `${siteUrl}/hussien#person`,
    name: "Hussien Ballouk",
    jobTitle: "Physics researcher and technical founder",
    url: new URL("/hussien", siteUrl).toString(),
  },
  employee: [
    {
      "@type": "Person",
      "@id": `${siteUrl}/hussien#person`,
      name: "Hussien Ballouk",
      jobTitle: "Physics researcher and technical founder",
      url: new URL("/hussien", siteUrl).toString(),
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hello@trixode.com",
    availableLanguage: ["English", "Spanish", "French"],
  },
  sameAs: [
    "https://github.com/trixodestudios",
    "https://x.com/trixodestudios",
    "https://www.instagram.com/trixodestudios.inc/",
  ],
  department: [
    {
      "@type": "ResearchOrganization",
      "@id": `${siteUrl}/lab#organization`,
      name: "Trixode Lab",
      url: new URL("/lab", siteUrl).toString(),
    },
    {
      "@type": "Organization",
      name: "Trixode Creative",
      url: process.env.NEXT_PUBLIC_CREATIVE_URL || "https://creative.trixode-studios.com",
    },
  ],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "SoftwareApplication",
        name: "Morphika",
        url: "https://www.morphika.ai",
        applicationCategory: "BusinessApplication",
        description: "Secure, shared memory for personal AI agents like Claude Code, Codex and Claude Desktop.",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Agent systems engineering",
        description: "Agent harnesses, memory, permissions and audit for teams putting AI agents into real work.",
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Web, brand and product interface design",
        description: "Websites, brand identities, product interfaces, motion and interactive 3D by Trixode Creative.",
      },
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  WebSite  (enables sitelinks search box in Google)                   */
/* ------------------------------------------------------------------ */

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Trixode Studios",
  url: siteUrl,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en-CA",
}

/* ------------------------------------------------------------------ */
/*  BreadcrumbList generator                                            */
/* ------------------------------------------------------------------ */

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: new URL(item.path, siteUrl).toString(),
      })),
    ],
  }
}

/* ------------------------------------------------------------------ */
/*  FAQPage generator                                                   */
/* ------------------------------------------------------------------ */

export function faqSchema(
  questions: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  }
}

/* ------------------------------------------------------------------ */
/*  Article / BlogPosting generator                                     */
/* ------------------------------------------------------------------ */

export function articleSchema(options: {
  title: string
  description: string
  slug: string
  date: string
  author: string
  image?: string
}) {
  const { title, description, slug, date, author, image } = options

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: new URL(`/blog/${slug}`, siteUrl).toString(),
    datePublished: date,
    dateModified: date,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Trixode Studios",
      logo: {
        "@type": "ImageObject",
        url: new URL("/logo.png", siteUrl).toString(),
      },
    },
    image: image || new URL("/logo.png", siteUrl).toString(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": new URL(`/blog/${slug}`, siteUrl).toString(),
    },
    inLanguage: "en-CA",
  }
}

/* ------------------------------------------------------------------ */
/*  Service page schema                                                 */
/* ------------------------------------------------------------------ */

export const servicePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": new URL("/pricing", siteUrl).toString(),
  name: "AI Services & Pricing — Trixode Studios",
  description:
    "AI agents, high-performance websites, and AI SEO services for businesses in Victoria, Vancouver, and BC.",
  url: new URL("/pricing", siteUrl).toString(),
  provider: { "@id": `${siteUrl}/#organization` },
  inLanguage: "en-CA",
}
