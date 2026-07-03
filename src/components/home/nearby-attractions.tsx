"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"
import { nearbyAttractions } from "@/data/travelGuide"
import { cn } from "@/lib/utils"

export function NearbyAttractions() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Nearby Attractions"
          title="Explore Jaipur"
          description="Discover the wonders of the Pink City, all within easy reach from The Urban Mango."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent -mx-4 px-4">
            {nearbyAttractions.map((attraction, index) => (
              <motion.div
                key={attraction.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-[280px] shrink-0 sm:w-[300px]"
              >
                <Card className="group h-full overflow-hidden border-0 bg-card shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={attraction.image}
                      alt={attraction.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <Badge className="absolute right-3 top-3 bg-background/90 text-foreground backdrop-blur-sm">
                      {attraction.category}
                    </Badge>
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-sm text-white/90">
                      <MapPin className="h-4 w-4" />
                      {attraction.distance}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-heading mb-1 text-lg font-semibold">
                      {attraction.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {attraction.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
