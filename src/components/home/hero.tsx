"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, ChevronDown, Calendar, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
}

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <>
    <section className="relative h-screen min-h-[600px] md:min-h-[700px] w-full overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1631049307262-da0ec9d70304?w=1600&q=80"
        alt="Luxury hotel room at The Urban Mango"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
        className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span className="inline-block rounded-full bg-white/10 border border-white/20 px-5 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
            The Urban Mango
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-heading max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg"
        >
          Experience Jaipur with{" "}
          <span className="text-[#F59E0B]">Comfort</span> &{" "}
          <span className="text-[#F59E0B]">Local Hospitality</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl drop-shadow"
        >
          Enjoy a peaceful stay in the heart of Jaipur with warm hospitality,
          modern comforts, and easy access to the city&apos;s iconic attractions.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button
            size="xl"
            className="bg-[#F59E0B] text-white shadow-xl shadow-[#F59E0B]/30 hover:bg-[#D97706] rounded-full px-10 font-semibold"
          >
            Book Your Stay
          </Button>
          <Button
            variant="outline"
            size="xl"
            className="rounded-full border-white/40 text-white hover:bg-white/15 hover:border-white/60 px-10 font-semibold"
          >
            Explore Jaipur
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="hidden md:block absolute bottom-6 left-1/2 z-30 w-full max-w-4xl -translate-x-1/2 px-4"
      >
        <div className="mx-auto rounded-2xl bg-[#1a1a2e]/90 backdrop-blur-xl p-3 shadow-2xl border border-white/10">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-3">
            <div className="flex w-full items-center gap-3 rounded-xl bg-white/10 px-4 py-3 sm:w-auto">
              <Calendar className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Check-in</p>
                <p className="text-sm font-semibold text-foreground">Select Date</p>
              </div>
            </div>
            <div className="flex w-full items-center gap-3 rounded-xl bg-white/10 px-4 py-3 sm:w-auto">
              <Calendar className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Check-out</p>
                <p className="text-sm font-semibold text-foreground">Select Date</p>
              </div>
            </div>
            <div className="flex w-full items-center gap-3 rounded-xl bg-white/10 px-4 py-3 sm:w-auto">
              <Users className="h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-medium text-muted-foreground">Guests</p>
                <p className="text-sm font-semibold text-foreground">2 Adults</p>
              </div>
            </div>
            <Button
              size="lg"
              className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary-dark shadow-lg sm:w-auto font-semibold"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={mounted ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="animate-float absolute right-6 top-32 z-30 hidden rounded-2xl bg-white/15 border border-white/25 p-4 shadow-xl backdrop-blur-md md:block"
      >
        <div className="text-center">
          <p className="text-2xl text-white drop-shadow">★★★★★</p>
          <p className="mt-1 text-lg font-bold text-white drop-shadow">4.8</p>
          <p className="text-xs text-white/80">Rating</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={mounted ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
        transition={{ duration: 0.8, delay: 1.7 }}
        className="animate-float absolute bottom-40 left-6 z-30 hidden rounded-2xl bg-white/15 border border-white/25 p-4 shadow-xl backdrop-blur-md md:block"
      >
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          <div>
            <p className="text-sm font-semibold text-white drop-shadow">Bani Park</p>
            <p className="text-xs text-white/80">Jaipur</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="scroll-indicator absolute bottom-2 left-1/2 z-30 -translate-x-1/2"
      >
        <ChevronDown className="h-6 w-6 text-white/60" />
      </motion.div>
    </section>

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      key="mobile-booking"
      animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="md:hidden relative -mt-10 z-10 px-4"
    >
      <div className="mx-auto max-w-4xl rounded-2xl bg-card border border-border shadow-xl p-3">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <div className="flex w-full items-center gap-3 rounded-xl bg-muted/50 px-4 py-3 sm:w-auto">
            <Calendar className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">Check-in</p>
              <p className="text-sm font-semibold text-foreground">Select Date</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-3 rounded-xl bg-muted/50 px-4 py-3 sm:w-auto">
            <Calendar className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">Check-out</p>
              <p className="text-sm font-semibold text-foreground">Select Date</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-3 rounded-xl bg-muted/50 px-4 py-3 sm:w-auto">
            <Users className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">Guests</p>
              <p className="text-sm font-semibold text-foreground">2 Adults</p>
            </div>
          </div>
          <Button
            size="lg"
            className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary-dark shadow-lg sm:w-auto font-semibold"
          >
            Check Availability
          </Button>
        </div>
      </div>
    </motion.div>
    </>
  )
}
