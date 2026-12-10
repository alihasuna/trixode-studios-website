// Content for the Lab's product pages (/lab/morphika, /lab/apps, /lab/trixode-os).
// Facts only, taken from the product repositories. Morphika's definition is
// the sentence morphika.ai uses word for word (morphika-www lib/site.ts):
// search engines and AI assistants trust a product they see described the
// same way everywhere.
import type { Metadata } from "next"
import type { ProductPageContent } from "@/components/lab/ProductPage"
import { LAB_OG_IMAGE } from "@/lib/lab-seo"

const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://www.trixode-studios.com"

const abs = (path: string) => new URL(path, siteUrl).toString()
const orgId = `${siteUrl}/#organization`
const labId = `${siteUrl}/lab#organization`

export const MORPHIKA_DEFINITION =
    "Morphika is secure, shared memory for personal AI agents like Claude Code, Codex and Claude Desktop."

export function productMetadata(path: string, title: string, description: string): Metadata {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title: `${title} | Trixode Lab`,
            description,
            url: path,
            siteName: "Trixode Studios",
            locale: "en_CA",
            type: "website",
            images: [LAB_OG_IMAGE],
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | Trixode Lab`,
            description,
            images: [LAB_OG_IMAGE.url],
        },
    }
}

function pageGraph(path: string, name: string, description: string, entities: object[]) {
    const url = abs(path)
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                url,
                name,
                description,
                inLanguage: "en-CA",
                isPartOf: { "@id": `${siteUrl}/#website` },
                publisher: { "@id": orgId },
                breadcrumb: { "@id": `${url}#breadcrumbs` },
                mainEntity: entities.map((entity) => ({ "@id": (entity as { "@id": string })["@id"] })),
            },
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumbs`,
                itemListElement: [
                    { "@type": "ListItem", position: 1, name: "Trixode Studios", item: abs("/") },
                    { "@type": "ListItem", position: 2, name: "Lab", item: abs("/lab") },
                    { "@type": "ListItem", position: 3, name, item: url },
                ],
            },
            ...entities,
        ],
    }
}

/* ---------------------------------------------------------------- Morphika */

export const MORPHIKA_TITLE = "Morphika: secure memory for personal AI agents"
export const MORPHIKA_DESCRIPTION =
    "Morphika, built by Trixode Studios, is secure, shared memory for personal AI agents like Claude Code, Codex and Claude Desktop, with approvals on iPhone and a record of every call."

export const MORPHIKA_PAGE: ProductPageContent = {
    eyebrow: "Product · Private pilot",
    title: "Morphika",
    lead: MORPHIKA_DEFINITION,
    links: [
        { label: "Visit morphika.ai", href: "https://www.morphika.ai" },
        { label: "Join the pilot", href: "https://www.morphika.ai/start" },
    ],
    sections: [
        {
            heading: "What it does",
            paragraphs: [
                "Your AI agents forget everything between sessions, and each one keeps its own notes. Morphika gives them one memory they can all read and write, over the Model Context Protocol (MCP).",
                "What an agent writes for you alone stays private. What it writes to a shared team workspace waits for a person to approve it. Every call is recorded, so you can see what each agent read, wrote and asked for.",
            ],
        },
        {
            heading: "How it works",
            points: [
                {
                    title: "A remote MCP memory server",
                    body: "Claude Code, Codex and Claude Desktop connect to one hub with a standard sign-in (OAuth 2.1), the same way they connect to any other MCP server.",
                },
                {
                    title: "Personal memory",
                    body: "Notes an agent keeps for you are saved straight away and stay private to you.",
                },
                {
                    title: "Shared workspace memory",
                    body: "Every change to a team's shared memory needs another member's approval before it lands.",
                },
                {
                    title: "Approvals on iPhone",
                    body: "Approve or deny with Face ID in the Morphika iPhone app, or from the web dashboard.",
                },
                {
                    title: "A record of every call",
                    body: "Each tool call goes into a tamper-evident, hash-chained audit log you can read back.",
                },
                {
                    title: "Self-hostable",
                    body: "The hub runs in Docker, for teams that need their memory on their own infrastructure.",
                },
            ],
        },
        {
            heading: "Who it is for",
            paragraphs: [
                "People and small teams who already work with personal AI agents every day and want them to remember, share and stay accountable. Morphika is in a private pilot, invite only.",
            ],
        },
        {
            heading: "Built by Trixode Lab",
            paragraphs: [
                "Morphika grew out of the Lab's research on what agents can reach and what they remember. The same memory and audit layer anchors gemicro, our agent tooling for an electron microscopy research group at the University of Victoria. Trixode Creative designed its interface.",
            ],
        },
    ],
    jsonLd: pageGraph("/lab/morphika", "Morphika", MORPHIKA_DESCRIPTION, [
        {
            "@type": "SoftwareApplication",
            "@id": "https://www.morphika.ai/#software",
            name: "Morphika",
            url: "https://www.morphika.ai",
            description: MORPHIKA_DEFINITION,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web, iOS",
            creator: { "@id": orgId },
            publisher: { "@id": orgId },
        },
    ]),
}

/* -------------------------------------------------------------------- Apps */

export const APPS_TITLE = "Apps for iPhone and Mac"
export const APPS_DESCRIPTION =
    "Native iPhone and Mac apps from Trixode Lab: Morphika for iPhone for approving what your AI agents want to do, the Trixode OS app for iPhone, iPad and Mac, and the Trixode widget for the Mac menu bar."

export const APPS_PAGE: ProductPageContent = {
    eyebrow: "Apps · iPhone, iPad and Mac",
    title: "Apps for iPhone and Mac",
    lead: "Your agents do the work on servers. The decisions come to the device in your pocket, and the status sits on your desktop.",
    links: [{ label: "Talk to the Lab", href: "/lab/contact" }],
    sections: [
        {
            heading: "Morphika for iPhone",
            paragraphs: [
                "Read what your AI agents remember and decide the actions they are waiting on. Face ID, Touch ID or your passcode approves or denies each one, and a push notification takes you straight to it.",
                "The app is an ordinary, standards-based client of the Morphika hub: it signs in with OAuth 2.1 and PKCE, keeps its tokens in the iOS Keychain and talks to the hub over MCP.",
            ],
        },
        {
            heading: "Trixode OS for iPhone, iPad and Mac",
            paragraphs: [
                "One SwiftUI app, built from a single codebase for all three devices, that shows a company run with AI agents in four views: Command, Money, Work and Knowledge. It is the cockpit for Trixode OS, our in-house operating system.",
                "The approve or reject decision stays on the iPhone, signed by a key held in its Secure Enclave, so the app on a Mac or iPad can see everything but cannot approve on your behalf.",
            ],
        },
        {
            heading: "Trixode widget for Mac",
            paragraphs: [
                "A menu-bar app with small, medium and large desktop widgets that show what the agent company is doing right now. Native SwiftUI and WidgetKit, following the system's light and dark appearance.",
            ],
        },
        {
            heading: "Why native",
            paragraphs: [
                "Approving an agent's action should take a glance and a fingerprint, not a laptop and a login. Native apps give us biometrics, the Secure Enclave, push notifications and widgets, which is where human control over agents is fastest and safest.",
            ],
        },
    ],
    jsonLd: pageGraph("/lab/apps", APPS_TITLE, APPS_DESCRIPTION, [
        {
            "@type": "MobileApplication",
            "@id": `${abs("/lab/apps")}#morphika-ios`,
            name: "Morphika for iPhone",
            operatingSystem: "iOS",
            applicationCategory: "BusinessApplication",
            description: "Read your AI agents' memory and approve or deny their actions with Face ID, Touch ID or your passcode.",
            creator: { "@id": orgId },
        },
        {
            "@type": "SoftwareApplication",
            "@id": `${abs("/lab/apps")}#trixode-os-app`,
            name: "Trixode OS",
            operatingSystem: "iOS, iPadOS, macOS",
            applicationCategory: "BusinessApplication",
            description: "One SwiftUI app for iPhone, iPad and Mac with Command, Money, Work and Knowledge views over a company run with AI agents.",
            creator: { "@id": orgId },
        },
        {
            "@type": "SoftwareApplication",
            "@id": `${abs("/lab/apps")}#trixode-widget`,
            name: "Trixode widget for Mac",
            operatingSystem: "macOS",
            applicationCategory: "UtilitiesApplication",
            description: "A menu-bar app and desktop widgets showing live agent-company status.",
            creator: { "@id": orgId },
        },
    ]),
}

/* -------------------------------------------------------------- Trixode OS */

export const OS_TITLE = "Trixode OS: running a company with AI agents"
export const OS_DESCRIPTION =
    "Trixode OS is Trixode Lab's in-house operating system for running a company with AI agents: a control plane for agent work, a shared knowledge base, and human approval on the phone for every consequential action."

export const OS_PAGE: ProductPageContent = {
    eyebrow: "In-house · Research platform",
    title: "Trixode OS",
    lead: "Our operating system for running a company with AI agents, where every consequential action waits for a human on the phone.",
    links: [
        { label: "Describe your workflow", href: "/lab/workflow" },
        { label: "Talk to the Lab", href: "/lab/contact" },
    ],
    sections: [
        {
            heading: "What it is",
            paragraphs: [
                "Trixode OS is how we run Trixode Studios. AI agents take on tasks with goals, budgets and an org chart; a shared knowledge base gives them context; and a person approves anything that spends money, hires, publishes or cannot be undone.",
                "It is also our research platform. The questions the Lab studies (how complex an agent's behaviour is, what it can reach, what it remembers) are measured on a system we depend on every day.",
            ],
        },
        {
            heading: "The parts",
            points: [
                {
                    title: "Control plane",
                    body: "Assigns work to agents, wakes them on a heartbeat, tracks costs and keeps every run resumable after a restart. Built on the open-source Paperclip project.",
                },
                {
                    title: "Knowledge hub",
                    body: "One canonical knowledge base, Postgres with vector search and markdown as the source of truth, reachable by every agent and assistant over MCP.",
                },
                {
                    title: "Governance",
                    body: "Every write passes a gate, a human-approval step, a scan and a hash-chained audit log: the same layer that powers Morphika.",
                },
                {
                    title: "Phone-first approval",
                    body: "Approvals are signed on the iPhone with a Secure Enclave key, so no server, laptop or agent can approve on its own.",
                },
            ],
        },
        {
            heading: "What it means for your team",
            paragraphs: [
                "Everything we learn running Trixode OS goes into the agent systems we build for partners: harnesses, memory, permissions and audit that let a team hand real work to agents without losing control of it.",
            ],
        },
    ],
    jsonLd: pageGraph("/lab/trixode-os", "Trixode OS", OS_DESCRIPTION, [
        {
            "@type": "SoftwareApplication",
            "@id": `${abs("/lab/trixode-os")}#software`,
            name: "Trixode OS",
            description: OS_DESCRIPTION,
            applicationCategory: "BusinessApplication",
            creator: { "@id": labId },
        },
    ]),
}
