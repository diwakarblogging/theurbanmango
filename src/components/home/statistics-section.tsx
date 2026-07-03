"use client"

import { motion } from "framer-motion"
import {
  Users,
  Star,
  Headphones,
  MapPin,
  type LucideIcon,
} from "lucide-react"
import { AnimatedCounter } from "@/components/common/animated-counter"
import { statistics } from "@/data/statistics"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  Users,
  Star,
  HeadphonesIcon: Headphones,
  MapPin,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
}

export function StatisticsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F59E0B] to-[#D97706] py-16 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {statistics.map((stat) => {
            const Icon = iconMap[stat.icon]
            return (
              <motion.div
                key={stat.id}
                variants={itemVariants}
                className="flex flex-col items-center justify-center rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/15"
              >
                {Icon && (
                  <Icon className="mb-4 h-8 w-8 text-white/80" />
                )}
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  className="text-white"
                />
                <p className="mt-2 text-sm font-medium uppercase tracking-widest text-white/80">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
