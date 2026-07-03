"use client"

import { motion } from "framer-motion"
import { Heart, Shield, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const values = [
  {
    icon: Heart,
    title: "Unmatched Comfort",
    description:
      "Every room is a sanctuary of tranquility. From premium linens to handpicked furnishings, we ensure every moment of your stay is wrapped in comfort.",
    color: "rose",
  },
  {
    icon: Shield,
    title: "Safety & Trust",
    description:
      "Your safety is our foundation. With 24/7 security, sanitized environments, and meticulous attention to every detail, you can relax with complete peace of mind.",
    color: "blue",
  },
  {
    icon: Sparkles,
    title: "Immaculate Cleanliness",
    description:
      "We uphold the highest standards of hygiene. Our housekeeping team ensures every corner sparkles, so you can focus on creating beautiful memories.",
    color: "amber",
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
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
} as const

export function Philosophy() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 via-background to-secondary/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading text-sm tracking-[0.2em] uppercase">
            Our Philosophy
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 leading-tight">
            The Pillars of{" "}
            <span className="text-gradient">Our Hospitality</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Three core values that define every aspect of the Urban Mango
            experience.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={cardVariants}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-full p-8 rounded-2xl border bg-card hover:shadow-lg hover:shadow-primary/5 transition-all duration-500">
                <div
                  className={cn(
                    "flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-500 group-hover:scale-110",
                    value.color === "rose" && "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
                    value.color === "blue" && "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
                    value.color === "amber" && "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
                  )}
                >
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
