import type { Metadata } from "next"
import { ProductPage } from "@/components/lab/ProductPage"
import { MORPHIKA_DESCRIPTION, MORPHIKA_PAGE, MORPHIKA_TITLE, productMetadata } from "@/lib/lab-products"

export const metadata: Metadata = productMetadata("/lab/morphika", MORPHIKA_TITLE, MORPHIKA_DESCRIPTION)

export default function Page() {
    return <ProductPage {...MORPHIKA_PAGE} />
}
