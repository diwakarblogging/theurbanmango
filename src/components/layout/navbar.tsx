"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Hotel, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/travel", label: "Travel Guide" },
  { href: "/scam-awareness", label: "Scam Awareness" },
  { href: "/local-tips", label: "Local Tips" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      const scrollY = window.scrollY
      document.body.style.position = "fixed"
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = "100%"
      document.body.style.overflow = "hidden"
    } else {
      const top = parseInt(document.body.style.top || "0", 10)
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.width = ""
      document.body.style.overflow = ""
      window.scrollTo(0, -top)
    }
    return () => {
      const top = parseInt(document.body.style.top || "0", 10)
      document.body.style.position = ""
      document.body.style.top = ""
      document.body.style.width = ""
      document.body.style.overflow = ""
      window.scrollTo(0, -top)
    }
  }, [mobileOpen])

  const isTransparent = !scrolled

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#111827]/90 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Hotel className="h-8 w-8 text-primary" />
            <span className={cn(
              "text-xl font-heading font-bold transition-colors",
              isTransparent ? "text-white drop-shadow-sm" : "text-gradient"
            )}>
              The Urban Mango
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-all",
                  isTransparent
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-foreground/80 hover:text-primary hover:bg-accent/50"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:07942694352">
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  "rounded-full transition-colors",
                  isTransparent
                    ? "border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                    : ""
                )}
              >
                <Phone className="h-4 w-4 mr-1" />
                Call Now
              </Button>
            </a>
            <Button
              variant="default"
              size="sm"
              className="rounded-full shadow-lg shadow-primary/25"
            >
              Book Stay
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              className={cn(
                "rounded-full p-2 transition-all",
                isTransparent
                  ? "text-white/80 hover:text-white"
                  : "text-foreground/80 hover:text-foreground"
              )}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-background border-l shadow-2xl z-[70] flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-border">
                <Link
                  href="/"
                  className="flex items-center gap-2.5"
                  onClick={() => setMobileOpen(false)}
                >
                  <Hotel className="h-7 w-7 text-primary" />
                  <span className="text-lg font-heading font-bold text-gradient">
                    The Urban Mango
                  </span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 text-foreground/80 hover:text-foreground hover:bg-accent transition-all"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-4 px-4">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3.5 text-base font-medium text-foreground/80 hover:text-primary rounded-xl hover:bg-accent/50 transition-all"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="p-6 border-t border-border space-y-3">
                <a href="tel:07942694352" className="block">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full rounded-full"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Now
                  </Button>
                </a>
                <Button
                  variant="default"
                  size="lg"
                  className="w-full rounded-full shadow-lg shadow-primary/25"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Stay
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
