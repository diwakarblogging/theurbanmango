"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/common/section-header"
import { cn } from "@/lib/utils"

export function AboutPreview() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=800&q=80"
                alt="The Urban Mango property"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-[#F59E0B] p-6 shadow-xl lg:block">
              <p className="text-3xl font-bold text-white">4+</p>
              <p className="text-sm text-white/80">Years of Hospitality</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="space-y-6"
          >
            <SectionHeader
              badge="About Us"
              title="Your Home Away from Home"
              centered={false}
              className="mb-0"
            />
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Welcome to The Urban Mango, a boutique homestay nestled in the
              heart of Jaipur. We blend modern comfort with authentic Rajasthani
              warmth to create an experience that feels like home.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Located in the peaceful Bani Park neighborhood, we offer easy
              access to Jaipur&apos;s iconic landmarks, vibrant bazaars, and
              cultural treasures. Every corner of our property is designed to
              make your stay memorable.
            </p>
            <Link href="/about">
              <Button
                variant="outline"
                size="lg"
                className="group rounded-full border-primary/30 text-primary hover:bg-primary hover:text-white"
              >
                Read More
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
