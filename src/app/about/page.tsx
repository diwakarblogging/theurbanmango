import { Metadata } from "next"
import { AboutHero } from "@/components/about/about-hero"
import { OurStory } from "@/components/about/our-story"
import { MissionVision } from "@/components/about/mission-vision"
import { Philosophy } from "@/components/about/philosophy"
import { TimelineSection } from "@/components/about/timeline-section"
import { AboutGallery } from "@/components/about/about-gallery"
import { AboutStats } from "@/components/about/about-stats"
import { CTABanner } from "@/components/common/cta-banner"

export const metadata: Metadata = {
  title: "About Us | The Urban Mango",
  description:
    "Discover the story behind The Urban Mango - Jaipur's premier homestay offering luxury, comfort, and authentic Rajasthani hospitality.",
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <OurStory />
      <AboutStats />
      <MissionVision />
      <Philosophy />
      <TimelineSection />
      <AboutGallery />
      <CTABanner />
    </main>
  )
}
