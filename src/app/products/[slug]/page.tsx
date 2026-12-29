import { notFound } from "next/navigation";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { formatPrice, getCategoryLabel } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{slug:string}> };
export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map(({slug}) => ({slug}));
}
async function getProduct(params: Props["params"]) {
  const {slug} = await params;
  return PRODUCTS.find(p => p.slug === slug) ?? notFound();
}
export async function generateMetadata({params}: Props) {
  const p = await getProduct(params);
  const url = siteConfig.url + "/products/" + p.slug;
  const title = p.name + " · " + formatPrice(p.price);
  const image = siteConfig.url + "/images/share/" + p.sku + ".jpg";
  return {
    title, description:p.description, alternates:{canonical:url},
    openGraph:{title, url, siteName:siteConfig.name, description:p.sku + " · " + p.description,
      images:[{url:image, width:720, height:960, type:"image/jpeg", alt:p.name}]},
    twitter:{card:"summary_large_image",title,description:p.description,images:[image]},
  };
}
export default async function ProductPage({params}: Props) {
  const p = await getProduct(params);
  return (
    <article className="editorial-container grid items-center gap-8 py-12 md:grid-cols-2">
      <div className="[&>div]:grid-cols-1 mx-auto w-full max-w-md">
        <ProductGrid products={[p]} priorityCount={1} />
      </div>
      <div className="max-w-lg">
        <Link href={`/categories?category=${p.category}`} className="eyebrow underline underline-offset-4">{getCategoryLabel(p.category)}</Link>
        <h1 className="heading-page mt-6">{p.name}</h1>
        <p className="my-5">{p.sku} · {formatPrice(p.price)}</p>
        <p className="leading-7">{p.description}</p>
        <p className="mt-6">Select the photo to choose your options and order on WhatsApp.</p>
      </div>
    </article>
  );
}
