"use client"

import { motion } from "framer-motion"
import {
  Snowflake,
  Wifi,
  Car,
  Zap,
  Tv,
  Bath,
  SprayCan,
  Headphones,
  Thermometer,
  Monitor,
  Shirt,
  WashingMachine,
  type LucideIcon,
} from "lucide-react"
import { SectionHeader } from "@/components/common/section-header"
import { amenities } from "@/data/amenities"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Snowflake,
  Wifi,
  Car,
  Zap,
  Tv,
  Bath,
  SprayCan,
  Headphones,
  Thermometer,
  Monitor,
  Shirt,
  WashingMachine,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
}

export function Amenities() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Amenities"
          title="Premium Amenities"
          description="Every comfort you need for a relaxing and memorable stay in Jaipur."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {amenities.map((amenity) => {
            const Icon = iconMap[amenity.icon]
            return (
              <motion.div
                key={amenity.id}
                variants={itemVariants}
                className="group cursor-default rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F59E0B]/10 text-[#F59E0B] transition-colors group-hover:bg-[#F59E0B] group-hover:text-white">
                  {Icon && <Icon className="h-6 w-6" />}
                </div>
                <h3 className="font-heading mb-1.5 text-base font-semibold">
                  {amenity.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {amenity.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
