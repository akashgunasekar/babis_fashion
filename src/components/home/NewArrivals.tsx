import { PRODUCTS } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function NewArrivals() {
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  return (
    <section className="section-space bg-[var(--surface)] border-y border-[var(--border)]">
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="The Latest Edit"
            heading={
              <>
                Fresh Styles, <span className="italic">Beautifully Curated.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 md:mt-16">
          <ProductGrid products={newArrivals} />
        </div>

        <Reveal className="mt-12 md:mt-16 text-center">
          <LinkButton href="/categories" variant="outline" size="lg">
            View All Products
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
