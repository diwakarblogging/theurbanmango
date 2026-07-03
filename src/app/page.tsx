import Hero from "@/components/home/hero"
import { AboutPreview } from "@/components/home/about-preview"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { Amenities } from "@/components/home/amenities"
import { RoomShowcase } from "@/components/home/room-showcase"
import { NearbyAttractions } from "@/components/home/nearby-attractions"
import { TravelGuidePreview } from "@/components/home/travel-guide-preview"
import { GallerySection } from "@/components/home/gallery-section"
import { Testimonials } from "@/components/home/testimonials"
import { FAQSection } from "@/components/home/faq-section"
import { StatisticsSection } from "@/components/home/statistics-section"
import { MapEmbed } from "@/components/common/map-embed"
import { CTABanner } from "@/components/common/cta-banner"

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <WhyChooseUs />
      <Amenities />
      <RoomShowcase />
      <StatisticsSection />
      <NearbyAttractions />
      <TravelGuidePreview />
      <Testimonials />
      <GallerySection />
      <FAQSection />
      <MapEmbed />
      <CTABanner />
    </main>
  )
}
