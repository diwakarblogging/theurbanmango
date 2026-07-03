"use client"

import { motion } from "framer-motion"
import { timeline } from "@/data/about"
import { cn } from "@/lib/utils"

export function TimelineSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 section-gradient" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading text-sm tracking-[0.2em] uppercase">
            Our Journey
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 leading-tight">
            The{" "}
            <span className="text-gradient">Timeline</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            From a dream to a home — tracing the milestones of The Urban Mango.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 via-primary/20 to-transparent md:-translate-x-px" />

          <div className="space-y-12 md:space-y-16">
            {timeline.map((event, index) => {
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={event.year}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={cn(
                    "relative pl-12 md:pl-0",
                    isLeft ? "md:pr-[50%] md:text-right" : "md:pl-[50%]"
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-1 w-4 h-4 rounded-full border-4 border-primary bg-background z-10",
                      "left-[10px] md:left-1/2 md:-translate-x-1/2",
                      isLeft ? "md:right-auto" : "md:left-1/2"
                    )}
                  />

                  <div className="relative">
                    <span className="inline-block font-heading text-3xl md:text-4xl font-bold text-gradient mb-2">
                      {event.year}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
