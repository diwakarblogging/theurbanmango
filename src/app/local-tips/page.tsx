"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import {
  UtensilsCrossed,
  Coffee,
  ShoppingBag,
  Bus,
  Car,
  Train,
  Sun,
  Backpack,
  Camera,
  DollarSign,
  Phone,
  Languages,
  Calendar,
  Wifi,
  CheckCircle,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { localTips } from "@/data/localTips"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/common/section-header"
import { CTABanner } from "@/components/common/cta-banner"

const iconMap: Record<string, React.ElementType> = {
  UtensilsCrossed,
  Coffee,
  ShoppingBag,
  Bus,
  Car,
  Train,
  Sun,
  Backpack,
  Camera,
  DollarSign,
  Phone,
  Languages,
  Calendar,
  Wifi,
  CheckCircle,
}

const categories = [
  "All",
  "Food",
  "Shopping",
  "Transport",
  "Weather",
  "Safety",
  "Culture",
  "Language",
  "Money",
  "Connectivity",
  "Travel",
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

export default function LocalTipsPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredTips = useMemo(
    () =>
      activeCategory === "All"
        ? localTips
        : localTips.filter((tip) => tip.category === activeCategory),
    [activeCategory]
  )

  const hindiPhrases = localTips.find(
    (tip) => tip.id === "lt12"
  )

  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1600&q=80"
          alt="Jaipur Local Experience"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Badge className="mb-6 px-5 py-1.5 text-xs uppercase tracking-[0.2em] bg-white/10 text-white border-white/20 backdrop-blur-sm">
              Insider Knowledge
            </Badge>
          </motion.div>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Local <span className="text-gradient">Tips</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Insider Knowledge for an Authentic Jaipur Experience
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="scroll-indicator w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 rounded-full bg-primary animate-pulse-slow" />
          </div>
        </motion.div>
      </section>

      <section className="py-16 lg:py-20 section-gradient">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <div className="flex gap-2 min-w-max">
              {categories.map((category, i) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap",
                    activeCategory === category
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                      : "bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted border border-border/50"
                  )}
                >
                  {category}
                  {activeCategory === category && (
                    <motion.span
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-full bg-primary"
                      style={{ zIndex: -1 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 -mt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredTips.map((tip) => {
              const Icon = iconMap[tip.icon] || CheckCircle
              return (
                <motion.div
                  key={tip.id}
                  variants={cardVariants}
                  className="group relative"
                >
                  <div className="relative h-full rounded-2xl border border-border/50 bg-white/80 dark:bg-card/80 backdrop-blur-sm p-6 lg:p-8 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:border-primary/20 hover:-translate-y-1">
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Badge
                        variant="secondary"
                        className="text-xs px-3 py-1"
                      >
                        {tip.category}
                      </Badge>
                    </div>

                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Icon className="h-7 w-7 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>

                    <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                      {tip.description}
                    </p>

                    <ul className="space-y-2.5">
                      {tip.tips.map((t, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm">
                          <ChevronRight className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-foreground/80">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {filteredTips.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-muted-foreground text-lg">
                No tips found for this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {hindiPhrases && (
        <section className="py-16 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary" />
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-xs uppercase tracking-widest mb-6 border border-white/10">
                <Sparkles className="h-3.5 w-3.5" />
                Connect with Locals
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Useful Hindi Phrases
              </h2>
              <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
                {hindiPhrases.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                {hindiPhrases.tips.map((phrase, i) => {
                  const [hindi, english] = phrase.split(" - ")
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                      className="group flex items-center gap-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-all duration-300 cursor-default"
                    >
                      <Languages className="h-5 w-5 text-primary-light shrink-0" />
                      <div className="text-left">
                        <p className="text-white font-medium text-sm">
                          {hindi}
                        </p>
                        <p className="text-white/60 text-xs">{english}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <CTABanner />
    </div>
  )
}
