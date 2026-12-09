import type { Metadata } from "next"
import { ProductPage } from "@/components/lab/ProductPage"
import { OS_DESCRIPTION, OS_PAGE, OS_TITLE, productMetadata } from "@/lib/lab-products"

export const metadata: Metadata = productMetadata("/lab/trixode-os", OS_TITLE, OS_DESCRIPTION)

export default function Page() {
    return <ProductPage {...OS_PAGE} />
}
