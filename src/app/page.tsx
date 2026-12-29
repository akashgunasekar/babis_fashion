import { Hero } from "@/components/home/Hero";
import { NewArrivals } from "@/components/home/NewArrivals";
import { EditorialSection } from "@/components/home/EditorialSection";
import { TrendingCollection } from "@/components/home/TrendingCollection";
import { BrandBenefits } from "@/components/home/BrandBenefits";
import { InstagramGallery } from "@/components/home/InstagramGallery";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewArrivals />
      <EditorialSection />
      <TrendingCollection />
      <BrandBenefits />
      <InstagramGallery />
    </>
  );
}
