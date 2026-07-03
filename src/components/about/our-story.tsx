"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import Image from "next/image"

export function OurStory() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 section-gradient" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
                alt="The Urban Mango interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary/10 rounded-full blur-2xl" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary font-heading text-sm tracking-[0.2em] uppercase">
                Discover
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 leading-tight">
                Our{" "}
                <span className="text-gradient">Story</span>
              </h2>
            </div>

            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p className="text-base sm:text-lg">
                The Urban Mango was born from a simple yet profound vision — to
                create a home away from home in the heart of the Pink City. What
                started as a passion project has blossomed into one of Jaipur's
                most beloved boutique homestays.
              </p>
              <p className="text-base sm:text-lg">
                Nestled in the tranquil Bani Park neighborhood, our property
                blends traditional Rajasthani architecture with modern luxury.
                Every room, every corridor, and every corner has been carefully
                curated to offer our guests an authentic experience of Jaipur's
                rich heritage.
              </p>
              <p className="text-base sm:text-lg">
                From the intricate hand-painted murals to the locally sourced
                furnishings, every element tells a story of craftsmanship,
        culture, and the warm hospitality that Rajasthan is famous for.
              </p>
            </div>

            <div className="relative pl-8 border-l-4 border-primary/30 py-2">
              <Quote className="absolute -left-3 top-0 h-6 w-6 text-primary" />
              <p className="text-lg sm:text-xl font-heading italic text-foreground/80 leading-relaxed">
                We don't just host guests; we welcome friends into our home.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                — The Urban Mango Team
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
