"use client"

import { motion } from "framer-motion"
import { MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MapEmbedProps {
  className?: string
}

export function MapEmbed({ className }: MapEmbedProps) {
  return (
    <section className={cn("py-16 lg:py-20", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          <div className="lg:col-span-1 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <MapPin className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-widest">
                  Our Location
                </span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold leading-tight">
                Find Us in Jaipur
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Nestled in the heart of the Pink City, The Urban Mango offers
                easy access to Jaipur&apos;s most iconic landmarks, bazaars,
                and cultural experiences.
              </p>
            </div>

            <div className="space-y-3 p-5 rounded-xl bg-muted/50 border">
              <p className="text-sm font-medium">The Urban Mango</p>
              <p className="text-sm text-muted-foreground">
                Jaipur, Rajasthan, India
              </p>
              <a
                href="https://maps.google.com/?q=26.9124,75.7873"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="rounded-full">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Open in Google Maps
                </Button>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="relative rounded-xl overflow-hidden shadow-lg border h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14228.636123456789!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU0JzQ0LjYiTiA3NcKwNDcnMTQuMiJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Urban Mango Location"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
