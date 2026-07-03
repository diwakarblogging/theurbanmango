"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"
import { attractions } from "@/data/travelGuide"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
}

export function TravelGuidePreview() {
  const previewDestinations = attractions.slice(0, 3)

  return (
    <section className="section-gradient relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Travel Guide"
          title="Plan Your Jaipur Trip"
          description="Let us help you explore the best of Jaipur with curated guides and local tips."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-8 md:grid-cols-3"
        >
          {previewDestinations.map((destination) => (
            <motion.div key={destination.id} variants={cardVariants}>
                <Card className="group h-full overflow-hidden border-0 bg-card shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-background/90 px-3 py-1 text-sm font-medium text-foreground backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                    {destination.rating}
                  </div>
                </div>
                <CardContent className="space-y-2 p-5">
                  <h3 className="font-heading text-lg font-bold">
                    {destination.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {destination.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ⏱ {destination.travelTime} · {destination.distance}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <Link href="/travel">
            <Button
              variant="outline"
              size="lg"
              className="group rounded-full border-[#F59E0B]/30 text-[#F59E0B] hover:bg-[#F59E0B] hover:text-white"
            >
              View Full Guide
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
