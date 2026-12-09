import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import LabFloatingNav from "@/components/lab/LabFloatingNav"
import LabFooter from "@/components/lab/LabFooter"

export type ProductSection = {
    heading: string
    paragraphs?: string[]
    points?: { title: string; body: string }[]
}

export type ProductLink = { label: string; href: string }

export type ProductPageContent = {
    /** small label over the title, e.g. "Product" */
    eyebrow: string
    title: string
    /** the one-sentence definition, shown as the lead */
    lead: string
    sections: ProductSection[]
    links: ProductLink[]
    /** JSON-LD graph for the page, already built */
    jsonLd: object
}

const isExternal = (href: string) => href.startsWith("http")

/**
 * A plain, fast, server-rendered Lab page for one product: no 3D, no loader,
 * every word in the HTML so search engines and AI assistants can read it.
 */
export function ProductPage({ eyebrow, title, lead, sections, links, jsonLd }: ProductPageContent) {
    return (
        <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
            <LabFloatingNav />

            <main className="relative z-10 px-6 pb-24 pt-32 md:px-16">
                <article className="mx-auto max-w-4xl">
                    <Link
                        href="/lab"
                        className="inline-flex items-center text-sm text-black/50 transition-colors hover:text-black dark:text-white/50 dark:hover:text-white"
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
                        Back to the Lab
                    </Link>

                    <p className="mt-12 font-mono text-xs uppercase tracking-widest text-black/40 dark:text-white/40">{eyebrow}</p>
                    <h1 className="mt-4 font-grotesk text-5xl font-light leading-tight md:text-7xl">{title}</h1>
                    <p className="mt-8 max-w-3xl font-grotesk text-2xl font-light leading-snug text-black/80 dark:text-white/80 md:text-3xl">
                        {lead}
                    </p>

                    {links.length > 0 && (
                        <div className="mt-10 flex flex-wrap gap-4">
                            {links.map((link, index) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    {...(isExternal(link.href) && { target: "_blank", rel: "noopener noreferrer" })}
                                    className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors ${
                                        index === 0
                                            ? "border-brand-blue bg-brand-blue text-white hover:bg-brand-blue/90"
                                            : "border-black/15 hover:border-black/40 dark:border-white/15 dark:hover:border-white/40"
                                    }`}
                                >
                                    {link.label}
                                    {isExternal(link.href) && <ArrowUpRight className="h-4 w-4" aria-hidden />}
                                </a>
                            ))}
                        </div>
                    )}

                    {sections.map((section) => (
                        <section key={section.heading} className="mt-24 border-t border-black/10 pt-12 dark:border-white/10">
                            <h2 className="font-grotesk text-3xl font-light md:text-4xl">{section.heading}</h2>
                            {section.paragraphs?.map((paragraph) => (
                                <p key={paragraph} className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-black/70 dark:text-white/70">
                                    {paragraph}
                                </p>
                            ))}
                            {section.points && (
                                <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
                                    {section.points.map((point) => (
                                        <div key={point.title}>
                                            <dt className="font-grotesk text-xl">{point.title}</dt>
                                            <dd className="mt-3 font-light leading-relaxed text-black/65 dark:text-white/65">{point.body}</dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                        </section>
                    ))}
                </article>
            </main>

            <LabFooter />
        </div>
    )
}
