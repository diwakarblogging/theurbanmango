"use client"

import { motion } from "framer-motion"
import { Target, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

const items = [
  {
    icon: Target,
    title: "Our Mission",
    highlights: ["unforgettable experiences", "personalized service"],
    description:
      "To provide every guest with unforgettable experiences rooted in authentic Rajasthani hospitality. We are committed to personalized service that anticipates needs before they are spoken, creating stays that linger in memory long after checkout.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    highlights: ["global benchmark", "cultural connection"],
    description:
      "To be recognized as a global benchmark for boutique homestays, where luxury meets cultural connection. We envision a world where travelers don't just visit destinations — they experience them through the eyes of those who call it home.",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
} as const

export function MissionVision() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-accent/30 to-background" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="group relative"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative h-full p-8 lg:p-10 rounded-2xl border bg-card/80 backdrop-blur-sm hover:shadow-xl transition-all duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-2xl lg:text-3xl font-bold">
                    {item.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed text-base lg:text-lg">
                  {highlightText(item.description, item.highlights)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function highlightText(text: string, highlights: string[]) {
  const parts = text.split(new RegExp(`(${highlights.join("|")})`, "gi"))
  return parts.map((part, i) => {
    const isHighlight = highlights.some(
      (h) => h.toLowerCase() === part.toLowerCase()
    )
    return isHighlight ? (
      <span key={i} className="text-gradient font-semibold">
        {part}
      </span>
    ) : (
      part
    )
  })
}
