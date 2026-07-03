"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Users, Maximize2, Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionHeader } from "@/components/common/section-header"
import { rooms } from "@/data/rooms"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
}

export function RoomShowcase() {
  return (
    <section className="section-gradient relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Our Rooms"
          title="Luxurious Accommodations"
          description="Choose from our carefully curated rooms designed for comfort, style, and a memorable stay."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-8 lg:grid-cols-3"
        >
          {rooms.map((room) => (
            <motion.div key={room.id} variants={cardVariants}>
                <Card className="group h-full overflow-hidden border-0 bg-card shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Badge className="bg-white/90 text-gray-900 backdrop-blur-sm">
                      <Users className="mr-1 h-3.5 w-3.5" />
                      {room.capacity}
                    </Badge>
                  </div>
                </div>

                <CardContent className="space-y-4 p-6">
                  <div className="flex items-start justify-between">
                    <h3 className="font-heading text-xl font-bold">
                      {room.name}
                    </h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Maximize2 className="h-3.5 w-3.5" />
                      {room.area}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {room.description}
                  </p>

                  <div className="space-y-2">
                    {room.features.slice(0, 4).map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#166534]" />
                        {feature}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <p className="font-heading text-2xl font-bold text-primary">
                      {room.price}
                    </p>
                    <Button
                      size="sm"
                      className="rounded-full bg-primary text-primary-foreground hover:bg-primary-dark"
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Link href="/rooms">
            <Button
              variant="outline"
              size="lg"
              className="group rounded-full border-[#F59E0B]/30 text-[#F59E0B] hover:bg-[#F59E0B] hover:text-white"
            >
              View All Rooms
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
