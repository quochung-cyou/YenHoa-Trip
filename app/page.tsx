import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { ScrollRevealSection } from '@/components/scroll-reveal-section'
import { BentoGrid } from '@/components/bento-grid'
import { DestinationsSection } from '@/components/destinations-section'
import { InteractiveMap } from '@/components/interactive-map'
import { ExperienceCategories } from '@/components/experience-categories'
import { TripCostEstimator } from '@/components/trip-cost-estimator'
import { CulturalHub } from '@/components/cultural-hub'
import { ItineraryBuilder } from '@/components/itinerary-builder'
import { StoryWall } from '@/components/story-wall'
import { Footer } from '@/components/footer'
import { VietnameseAnimations } from '@/components/vietnamese-animations'

export default function Home() {
  return (
    <main className="relative">
      <VietnameseAnimations />
      <Navigation />
      <HeroSection />
      <ScrollRevealSection />
      <div id="destinations">
        <BentoGrid />
        <DestinationsSection />
      </div>
      <InteractiveMap />
      <div id="experiences">
        <ExperienceCategories />
      </div>
      <TripCostEstimator />
      <CulturalHub />
      <ItineraryBuilder />
      <Footer />
    </main>
  );
}
