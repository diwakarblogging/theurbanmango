"use client"

import { motion } from "framer-motion"
import {
  Clock,
  MapPin,
  Wifi,
  Sparkles,
  Users,
  Gem,
  Compass,
  Bed,
  Shield,
  type LucideIcon,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"
import { features } from "@/data/features"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Clock,
  MapPin,
  Wifi,
  Sparkles,
  Users,
  Gem,
  Compass,
  Bed,
  Shield,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
}

export function WhyChooseUs() {
  return (
    <section className="section-gradient relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Why Choose Us"
          title="Designed for Your Comfort"
          description="Experience the perfect blend of luxury, convenience, and authentic Rajasthani hospitality."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div key={feature.id} variants={cardVariants}>
                <Card className="group h-full cursor-default border-0 bg-card/70 shadow-md backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
                  <CardContent className="flex flex-col items-start gap-4 p-6 lg:p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F59E0B]/10 text-[#F59E0B] transition-colors group-hover:bg-[#F59E0B] group-hover:text-white">
                      {Icon && <Icon className="h-7 w-7" />}
                    </div>
                    <h3 className="font-heading text-xl font-semibold">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
