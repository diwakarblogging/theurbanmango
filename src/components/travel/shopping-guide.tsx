"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  ShoppingBag,
  Gem,
  MapPin,
  Clock,
  Star,
  Lightbulb,
} from "lucide-react"
import { SectionHeader } from "@/components/common/section-header"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const markets = [
  {
    name: "Bapu Bazaar",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=600&q=80",
    specialty: "Textiles, Handicrafts, Mojaris",
    distance: "3 km",
    rating: 4.3,
    bestTime: "Evening (6 PM - 9 PM)",
    tip: "Bargain hard! Start from 50% of the quoted price and settle around 60-70%.",
    highlights: [
      "Rajasthani fabrics and quilts",
      "Handcrafted leather mojaris",
      "Brassware and home decor",
    ],
  },
  {
    name: "Johari Bazaar",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80",
    specialty: "Kundan & Meenakari Jewelry",
    distance: "3.5 km",
    rating: 4.4,
    bestTime: "Evening (5 PM - 8 PM)",
    tip: "Look for certified shops for authentic jewelry. Always ask for a certificate of purity.",
    highlights: [
      "Traditional Kundan jewelry",
      "Meenakari enamel work",
      "Polki diamond sets",
    ],
  },
  {
    name: "Chandpole Bazaar",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    specialty: "Marble & Stone Carvings",
    distance: "4 km",
    rating: 4.2,
    bestTime: "Morning (10 AM - 1 PM)",
    tip: "Watch artisans at work. Custom orders take 2-3 days, plan accordingly.",
    highlights: [
      "Hand-carved marble deities",
      "Red sandstone decor",
      "Stone inlay work",
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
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

export function ShoppingGuide() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/50 via-background to-accent/50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Shopping"
          title="Shopping Guide"
          description="Discover the best markets and bring home a piece of Jaipur."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-8"
        >
          {markets.map((market, index) => (
            <motion.div
              key={market.name}
              variants={cardVariants}
              className="group"
            >
              <div
                className={cn(
                  "flex flex-col lg:flex-row rounded-2xl border bg-card overflow-hidden hover:shadow-xl transition-all duration-500",
                  index % 2 === 1 && "lg:flex-row-reverse"
                )}
              >
                <div className="relative h-64 lg:h-auto lg:w-96 shrink-0 overflow-hidden">
                  <Image
                    src={market.image}
                    alt={market.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 1024px) 100vw, 384px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent lg:bg-gradient-to-r" />
                </div>

                <div className="flex-1 p-6 lg:p-8 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-2xl font-bold">
                        {market.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {market.specialty}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1 shrink-0"
                    >
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      {market.rating}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-primary" />
                      {market.distance}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-primary" />
                      {market.bestTime}
                    </span>
                  </div>

                  <div className="flex items-start gap-2 p-3 rounded-xl bg-primary/5 border border-primary/10">
                    <Lightbulb className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">
                        Pro Tip:
                      </span>{" "}
                      {market.tip}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">
                      Highlights
                    </p>
                    <ul className="space-y-1">
                      {market.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border text-center"
        >
          <ShoppingBag className="h-10 w-10 text-primary mx-auto mb-4" />
          <h3 className="font-heading text-2xl font-bold mb-2">
            Shopping Tips
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Most markets in Jaipur open around 10 AM and stay open until 9 PM.
            Bargaining is expected — start at 50% of the asking price. Carry cash
            as many small shops don't accept cards. Weekdays are less crowded
            than weekends.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
