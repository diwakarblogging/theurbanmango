"use client"

import { motion } from "framer-motion"
import { Users, Calendar, Globe, Star } from "lucide-react"
import { aboutStats } from "@/data/about"
import { AnimatedCounter } from "@/components/common/animated-counter"

const iconMap: Record<string, React.ElementType> = {
  "Happy Guests": Users,
  "Years of Service": Calendar,
  "Nationalities Hosted": Globe,
  "Guest Rating": Star,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
} as const

function getStatValue(value: string) {
  const numeric = parseInt(value.replace(/[^0-9.]/g, ""))
  const suffix = value.replace(/[0-9.]/g, "")
  return { numeric, suffix }
}

export function AboutStats() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {aboutStats.map((stat) => {
            const Icon = iconMap[stat.label] || Star
            const { numeric, suffix } = getStatValue(stat.value)

            return (
              <motion.div
                key={stat.label}
                variants={cardVariants}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <AnimatedCounter
                  end={numeric}
                  suffix={suffix}
                  className="text-white"
                />
                <p className="mt-2 text-white/80 text-sm sm:text-base font-medium tracking-wide">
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
