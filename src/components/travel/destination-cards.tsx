"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import {
  MapPin,
  Star,
  Clock,
  Sun,
  Search,
  ExternalLink,
} from "lucide-react"
import { attractions } from "@/data/travelGuide"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const categories = [
  { label: "All", value: "all" },
  { label: "Forts", value: "Fort" },
  { label: "Monuments", value: "Monument" },
  { label: "Palaces", value: "Palace" },
  { label: "Markets", value: "Market" },
]

function getAttractionCategory(name: string, description: string): string {
  const text = `${name} ${description}`.toLowerCase()
  if (text.includes("fort")) return "Fort"
  if (text.includes("palace") || text.includes("mahal") || text.includes("hawa"))
    return "Palace"
  if (text.includes("market") || text.includes("bazaar")) return "Market"
  return "Monument"
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.3 },
  },
} as const

export function DestinationCards() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredAttractions = useMemo(() => {
    return attractions.filter((attraction) => {
      const category = getAttractionCategory(attraction.name, attraction.description)
      const matchesCategory =
        activeCategory === "all" || category === activeCategory
      const matchesSearch =
        searchQuery === "" ||
        attraction.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attraction.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  const openGoogleMaps = (name: string, lat: number, lng: number) => {
    window.open(
      `https://www.google.com/maps/search/${encodeURIComponent(
        name
      )}/@${lat},${lng},17z`,
      "_blank"
    )
  }

  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-heading text-sm tracking-[0.2em] uppercase">
            Explore
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 leading-tight">
            Top{" "}
            <span className="text-gradient">Attractions</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Discover the iconic landmarks and hidden gems of the Pink City.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={cn(
                  "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === cat.value
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search attractions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 rounded-full"
            />
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredAttractions.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-20"
              >
                <p className="text-muted-foreground text-lg">
                  No attractions found. Try a different search.
                </p>
              </motion.div>
            ) : (
              filteredAttractions.map((attraction) => {
                const category = getAttractionCategory(
                  attraction.name,
                  attraction.description
                )
                return (
                  <motion.div
                    key={attraction.id}
                    variants={cardVariants}
                    layout
                    exit="exit"
                    className="group"
                  >
                    <div className="relative h-full rounded-2xl border bg-card overflow-hidden hover:shadow-xl transition-all duration-500">
                      <div className="relative h-56 overflow-hidden">
                        <Image
                          src={attraction.image}
                          alt={attraction.name}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute top-4 left-4">
                          <Badge variant="secondary" className="bg-white/90 text-foreground backdrop-blur-sm">
                            {category}
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center gap-2 text-white">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm font-medium">
                              {attraction.distance} ({attraction.travelTime})
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 space-y-4">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-heading text-xl font-bold">
                            {attraction.name}
                          </h3>
                          <div className="flex items-center gap-1 shrink-0">
                            <Star className="h-4 w-4 fill-primary text-primary" />
                            <span className="text-sm font-medium">
                              {attraction.rating}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                          {attraction.description}
                        </p>

                        <div className="space-y-2 pt-2 border-t">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Sun className="h-4 w-4 text-primary" />
                            <span>
                              Best time:{" "}
                              <span className="font-medium text-foreground">
                                {attraction.bestTime}
                              </span>
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4 text-primary" />
                            <span>
                              Hours:{" "}
                              <span className="font-medium text-foreground">
                                {attraction.openingHours}
                              </span>
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-3 pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 rounded-full"
                            onClick={() =>
                              openGoogleMaps(
                                attraction.name,
                                attraction.coordinates.lat,
                                attraction.coordinates.lng
                              )
                            }
                          >
                            <MapPin className="h-4 w-4 mr-1" />
                            Open in Maps
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 rounded-full"
                          >
                            Learn More
                            <ExternalLink className="h-4 w-4 ml-1" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
