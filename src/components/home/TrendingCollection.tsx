import { PRODUCTS } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function TrendingCollection() {
  // Show a curated second selection emphasizing versatility across both edits
  const trending = PRODUCTS.filter((p) => !p.isNew && p.isFeatured).slice(0, 4);

  return (
    <section className="section-space bg-[var(--background)]">
      <div className="editorial-container">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            align="left"
            eyebrow="The Style Edit"
            heading={
              <>
                Discover Your <span className="italic">Next Favourite.</span>
              </>
            }
          />
          <LinkButton href="/categories" variant="ghost" size="sm" className="self-start md:self-auto px-0 border-b border-[var(--foreground)]/40 hover:border-[var(--accent)]">
            Explore the Edit
          </LinkButton>
        </Reveal>

        <ProductGrid products={trending} />
      </div>
    </section>
  );
}
