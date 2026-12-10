// Shared SEO values for the Lab micro-site (/lab/*).
// Kept out of app/lab/layout.tsx because Next.js layouts may only export
// route-segment fields.

export const LAB_TITLE = "Trixode Lab: AI agent products, research and engineering"

export const LAB_DESCRIPTION =
    "Trixode Lab builds AI agent products, including Morphika and its iPhone app, researches the complexity and security of agentic systems, and builds agent harnesses for partners. Part of Trixode Studios, Victoria, BC."

export const LAB_SHORT_DESCRIPTION =
    "AI agent products (Morphika, iPhone and Mac apps), agent security research and agent engineering, from Trixode Studios in Victoria, BC."

// A child segment's `openGraph` replaces the parent's entirely, so every Lab
// layout re-declares this image.
export const LAB_OG_IMAGE = {
    url: "/og/lab.png",
    width: 1200,
    height: 630,
    alt: "Trixode Lab: the mathematics of agentic systems",
}
