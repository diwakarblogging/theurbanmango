"use client"

import { motion } from "framer-motion"
import { Camera } from "lucide-react"
import { cn } from "@/lib/utils"
import { SectionHeader } from "@/components/common/section-header"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    alt: "Luxury hotel pool",
  },
  {
    src: "https://images.unsplash.com/photo-1549638441-b787d2e11f14?w=600&q=80",
    alt: "Heritage architecture",
  },
  {
    src: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80",
    alt: "Hotel interior",
  },
  {
    src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80",
    alt: "Luxury room",
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80",
    alt: "Hotel restaurant",
  },
  {
    src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    alt: "Hotel exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
    alt: "Spa and wellness",
  },
  {
    src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&q=80",
    alt: "Hotel lobby",
  },
]

interface InstagramGalleryProps {
  className?: string
}

export function InstagramGallery({ className }: InstagramGalleryProps) {
  return (
    <section className={cn("py-16 lg:py-20", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <SectionHeader
            badge="Instagram"
            title="Follow Us on Instagram"
            description="Tag @theurbanmango for a chance to be featured."
            centered={false}
            className="mb-0"
          />
          <Button
            variant="outline"
            size="sm"
            className="rounded-full hidden sm:flex items-center gap-2"
          >
            <Camera className="h-4 w-4" />
            Follow Us
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        >
          {galleryImages.map((image, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="group relative aspect-square rounded-xl overflow-hidden bg-muted border cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
              <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                <p className="text-xs text-white font-medium truncate">
                  {image.alt}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" size="sm" className="rounded-full">
            <Camera className="mr-2 h-4 w-4" />
            Follow Us on Instagram
          </Button>
        </div>
      </div>
    </section>
  )
}
