"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  Hotel,
  Phone,
  Mail,
  MapPin,
  Globe,
  Camera,
  MessageCircle,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
}

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/travel", label: "Travel Guide" },
  { href: "/scam-awareness", label: "Scam Awareness" },
  { href: "/local-tips", label: "Local Tips" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

const socialLinks = [
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: Camera, href: "#", label: "Instagram" },
  { icon: MessageCircle, href: "#", label: "Twitter" },
  { icon: MapPin, href: "#", label: "TripAdvisor" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-background">
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <motion.div className="space-y-5" {...fadeUp}>
            <Link href="/" className="flex items-center gap-2.5">
              <Hotel className="h-8 w-8 text-primary" />
              <span className="text-xl font-heading font-bold text-gradient">
                The Urban Mango
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Experience the vibrant culture and luxury hospitality of Jaipur
              at The Urban Mango &mdash; where tradition meets modern elegance.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="rounded-full p-2.5 border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="space-y-5"
            {...fadeUp}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground/60">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="space-y-5"
            {...fadeUp}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground/60">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Jaipur, Rajasthan, India
                </span>
              </li>
              <li>
                <a
                  href="tel:07942694352"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span>07942 694352</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@theurbanmango.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span>info@theurbanmango.com</span>
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="space-y-5"
            {...fadeUp}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-widest text-foreground/60">
              Newsletter
            </h3>
            <p className="text-sm text-muted-foreground">
              Subscribe for exclusive offers and travel tips.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="h-10 text-sm"
              />
              <Button size="sm" className="shrink-0 rounded-full">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; 2025 The Urban Mango. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>

        <div className="mt-6 text-center">
          <span className="inline-block text-[10px] uppercase tracking-widest text-muted-foreground/40 border border-border/30 rounded-full px-4 py-1.5">
            Demo Website Concept for The Urban Mango
          </span>
        </div>
      </div>
    </footer>
  )
}
