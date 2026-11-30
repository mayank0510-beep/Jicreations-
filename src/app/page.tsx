import HeroSlider from '@/components/home/HeroSlider';
import CategoryCircles from '@/components/home/CategoryCircles';
import FeaturedTabs from '@/components/home/FeaturedTabs';
import CustomizerBanner from '@/components/home/CustomizerBanner';
import WorkshopsShowcase from '@/components/home/WorkshopsShowcase';
import VideoReelsSection from '@/components/home/VideoReelsSection';
import ReviewsTicker from '@/components/home/ReviewsTicker';
import { fetchLiveProducts } from '@/lib/catalog';

export const revalidate = 60;

export default async function HomePage() {
  const products = await fetchLiveProducts();

  return (
    <div className="space-y-0">
      <HeroSlider />
      <CategoryCircles products={products} />
      <FeaturedTabs products={products} />
      <CustomizerBanner />
      <WorkshopsShowcase />
      <VideoReelsSection />
      <ReviewsTicker />
    </div>
  );
}
