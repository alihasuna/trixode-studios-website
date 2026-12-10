import type React from "react"
import type { Metadata } from "next"

// Design exploration, not a public page: keep it out of search.
export const metadata: Metadata = {
    title: "Home 2",
    robots: { index: false, follow: true },
}

export default function Home2Layout({ children }: { children: React.ReactNode }) {
    return children
}
