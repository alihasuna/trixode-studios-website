import type { Metadata } from "next"
import { ProductPage } from "@/components/lab/ProductPage"
import { APPS_DESCRIPTION, APPS_PAGE, APPS_TITLE, productMetadata } from "@/lib/lab-products"

export const metadata: Metadata = productMetadata("/lab/apps", APPS_TITLE, APPS_DESCRIPTION)

export default function Page() {
    return <ProductPage {...APPS_PAGE} />
}
