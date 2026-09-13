import HeroSlider from '@/components/home/HeroSlider';
import CategoryCircles from '@/components/home/CategoryCircles';
import FeaturedTabs from '@/components/home/FeaturedTabs';
import CustomizerBanner from '@/components/home/CustomizerBanner';
import WorkshopsShowcase from '@/components/home/WorkshopsShowcase';
import VideoReelsSection from '@/components/home/VideoReelsSection';
import ReviewsTicker from '@/components/home/ReviewsTicker';

export default function HomePage() {
  return (
    <div className="space-y-0">
      <HeroSlider />
      <CategoryCircles />
      <FeaturedTabs />
      <CustomizerBanner />
      <WorkshopsShowcase />
      <VideoReelsSection />
      <ReviewsTicker />
    </div>
  );
}
