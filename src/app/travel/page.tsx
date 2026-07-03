import { Metadata } from "next"
import { TravelHero } from "@/components/travel/travel-hero"
import { DestinationCards } from "@/components/travel/destination-cards"
import { Itineraries } from "@/components/travel/itineraries"
import { RestaurantsGuide } from "@/components/travel/restaurants-guide"
import { ShoppingGuide } from "@/components/travel/shopping-guide"
import { CTABanner } from "@/components/common/cta-banner"

export const metadata: Metadata = {
  title: "Travel Guide | The Urban Mango",
  description:
    "Explore Jaipur with our comprehensive travel guide. Discover forts, palaces, markets, restaurants, and curated itineraries for the Pink City.",
}

export default function TravelPage() {
  return (
    <main>
      <TravelHero />
      <DestinationCards />
      <Itineraries />
      <RestaurantsGuide />
      <ShoppingGuide />
      <CTABanner />
    </main>
  )
}
