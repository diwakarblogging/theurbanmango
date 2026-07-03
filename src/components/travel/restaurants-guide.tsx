"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { MapPin, Star, IndianRupee } from "lucide-react"
import { SectionHeader } from "@/components/common/section-header"
import { nearbyRestaurants } from "@/data/travelGuide"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
} as const

export function RestaurantsGuide() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Food & Dining"
          title="Nearby Restaurants"
          description="Savor the flavors of Jaipur at these handpicked restaurants near The Urban Mango."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {nearbyRestaurants.map((restaurant) => (
            <motion.div
              key={restaurant.id}
              variants={cardVariants}
              className="group"
            >
              <div className="relative h-full rounded-2xl border bg-card overflow-hidden hover:shadow-xl transition-all duration-500">
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-white/90 text-foreground backdrop-blur-sm border-0">
                      {restaurant.cuisine}
                    </Badge>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-base font-bold leading-tight">
                      {restaurant.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      <span>{restaurant.distance}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                      <span>{restaurant.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <IndianRupee className="h-3.5 w-3.5 text-primary" />
                      <span className="text-[10px]">{restaurant.priceRange}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {restaurant.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
