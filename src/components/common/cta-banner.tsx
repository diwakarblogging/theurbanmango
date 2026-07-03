"use client"

import { motion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CTABannerProps {
  className?: string
}

export function CTABanner({ className }: CTABannerProps) {
  return (
    <section className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary" />
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8 max-w-3xl mx-auto"
        >
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready to Experience The Urban Mango?
          </h2>
          <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            Book your stay today and immerse yourself in the rich culture,
            vibrant colors, and warm hospitality of Jaipur.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="xl"
              className="rounded-full bg-white text-primary hover:bg-white/90 shadow-xl shadow-black/20"
            >
              Book Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <a href="tel:07942694352">
              <Button
                variant="outline"
                size="xl"
                className="rounded-full border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                <Phone className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
