import type { Metadata } from "next"
import { TwoPaths, type PathOption } from "@/components/entry/TwoPaths"
import { DESTINATIONS } from "@/lib/destinations"
import { defaultOgImage } from "@/lib/metadata"
// The two-paths scene: the founder's text-free export of the concept in
// docs/entry/two-paths-concept.png (1672×941). Swap the file, keep the name.
// Static import → Next sizes it and builds the blur placeholder shown while
// the full image streams in.
import scene from "@/public/images/entry/two-paths.jpg"

const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://www.trixode-studios.com"

// What the studio makes, said plainly: shown under the headline.
const SUMMARY =
    "We build AI agent products like Morphika, and design the interfaces people use them through."

const description =
    "Trixode Studios is two paths under one name. Trixode Lab builds AI agent products, including Morphika and its iPhone app, and researches agent security. Trixode Creative designs websites, brands and product interfaces. Victoria, BC."

export const metadata: Metadata = {
    title: { absolute: "Trixode Studios | AI agent products and creative studio" },
    description,
    alternates: {
        canonical: baseUrl,
    },
    openGraph: {
        title: "Trixode Studios: Two paths. One vision.",
        description,
        url: baseUrl,
        type: "website",
        images: [{ url: defaultOgImage, width: 1200, height: 630, alt: "Trixode Studios" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Trixode Studios",
        description,
        images: [defaultOgImage],
    },
}

// Umbrella entry: Trixode Studios is one brand with two destinations —
// Lab (this deployment, /lab) and Creative (the trixode-agency deployment).
const LAB: PathOption = {
    id: "lab",
    index: "01",
    name: "Lab",
    traits: ["Morphika", "iPhone & Mac apps", "Agent research", "Custom agent systems"],
    cta: "Enter Lab",
    href: DESTINATIONS.lab.href,
}

const CREATIVE: PathOption = {
    id: "creative",
    index: "02",
    name: "Creative",
    traits: ["Websites", "Brand identity", "Product interfaces", "3D & motion"],
    cta: "Enter Creative",
    href: DESTINATIONS.creative.href,
    external: true,
    live: DESTINATIONS.creative.live,
}

export default function StudioEntryPage() {
    return <TwoPaths image={scene} lab={LAB} creative={CREATIVE} summary={SUMMARY} />
}
