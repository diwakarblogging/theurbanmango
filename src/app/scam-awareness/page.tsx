"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import {
  Shield,
  UserX,
  Car,
  Gem,
  Brush,
  Ticket,
  Smartphone,
  Banknote,
  Hotel,
  Moon,
  Flame,
  Headphones,
  Heart,
  Phone,
  CheckCircle,
  AlertTriangle,
  ShieldAlert,
  PhoneCall,
  Ambulance,
} from "lucide-react"
import { scamAlerts, emergencyContacts } from "@/data/scamAlerts"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"
import { CTABanner } from "@/components/common/cta-banner"

const scamIconMap: Record<string, React.ElementType> = {
  UserX,
  Car,
  Gem,
  Brush,
  Ticket,
  Shield,
  Smartphone,
  Banknote,
  Hotel,
  Moon,
}

const emergencyIconMap: Record<string, React.ElementType> = {
  Shield: ShieldAlert,
  Ambulance: Ambulance || Heart,
  Flame,
  Headphones,
  ShieldHalf: Shield,
  Heart,
  Phone,
}

const severityConfig = {
  high: {
    color: "border-rose-200 dark:border-rose-900/50",
    bg: "bg-rose-50 dark:bg-rose-950/30",
    badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800",
    icon: "text-rose-500",
    dot: "bg-rose-500",
  },
  medium: {
    color: "border-amber-200 dark:border-amber-900/50",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    badge: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800",
    icon: "text-amber-500",
    dot: "bg-amber-500",
  },
  low: {
    color: "border-yellow-200 dark:border-yellow-900/50",
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
    badge: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
    icon: "text-yellow-500",
    dot: "bg-yellow-500",
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
}

export default function ScamAwarenessPage() {
  return (
    <div className="min-h-screen">
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=1600&q=80"
          alt="Stay Safe in Jaipur"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-transparent to-secondary/15" />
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
              Travel Safe
            </Badge>
          </motion.div>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Stay Safe in{" "}
            <span className="text-gradient">Jaipur</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Essential Tips for a Secure and Worry-Free Trip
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

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Know Before You Go"
            title="Common Scams & How to Avoid Them"
            description="Stay informed about common tourist scams in Jaipur. Knowledge is your best defense against fraud and overcharging."
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {scamAlerts.map((scam) => {
              const Icon = scamIconMap[scam.icon] || Shield
              const severity = severityConfig[scam.severity]

              return (
                <motion.div key={scam.id} variants={cardVariants}>
                  <Card
                    className={cn(
                      "h-full border-2 transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
                      severity.color,
                      severity.bg
                    )}
                  >
                    <CardContent className="p-6 lg:p-8">
                      <div className="flex items-start gap-4 mb-5">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                            scam.severity === "high"
                              ? "bg-rose-100 dark:bg-rose-900/30"
                              : scam.severity === "medium"
                                ? "bg-amber-100 dark:bg-amber-900/30"
                                : "bg-yellow-100 dark:bg-yellow-900/30"
                          )}
                        >
                          <Icon
                            className={cn(
                              "h-6 w-6",
                              severity.icon
                            )}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-heading text-lg font-bold">
                              {scam.title}
                            </h3>
                            <Badge
                              className={cn(
                                "text-[10px] uppercase tracking-wider px-2.5 py-0.5 border",
                                severity.badge
                              )}
                            >
                              {scam.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {scam.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-widest text-foreground/60 mb-3 flex items-center gap-2">
                          <Shield className="h-3.5 w-3.5 text-primary" />
                          Prevention Tips
                        </p>
                        <ul className="space-y-2">
                          {scam.prevention.map((tip, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm"
                            >
                              <CheckCircle
                                className={cn(
                                  "h-4 w-4 mt-0.5 shrink-0",
                                  severity.icon
                                )}
                              />
                              <span className="text-foreground/80">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-16 lg:py-20 section-gradient">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="24/7 Assistance"
            title="Emergency Contacts"
            description="Keep these numbers handy during your stay in Jaipur. The Urban Mango team is always here to help."
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          >
            {emergencyContacts.map((contact, i) => {
              const Icon = emergencyIconMap[contact.icon] || Phone
              const isHotel = contact.id === "e7"

              return (
                <motion.div
                  key={contact.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                >
                  <Card
                    className={cn(
                      "h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
                      isHotel && "border-primary/30 bg-primary/5"
                    )}
                  >
                    <CardContent className="p-5 lg:p-6 flex flex-col items-center text-center gap-3">
                      <div
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center",
                          isHotel
                            ? "bg-primary/10"
                            : "bg-muted"
                        )}
                      >
                        <Icon
                          className={cn(
                            "h-6 w-6",
                            isHotel ? "text-primary" : "text-muted-foreground"
                          )}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">
                          {contact.service}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {contact.description}
                        </p>
                      </div>
                      <p
                        className={cn(
                          "text-xl font-bold font-heading",
                          isHotel ? "text-primary" : "text-foreground"
                        )}
                      >
                        {contact.number}
                      </p>
                      <a href={`tel:${contact.number.replace(/\s/g, "")}`}>
                        <Button
                          variant={isHotel ? "default" : "outline"}
                          size="sm"
                          className="rounded-full"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          Call Now
                        </Button>
                      </a>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </div>
  )
}
