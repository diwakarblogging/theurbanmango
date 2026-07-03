"use client"

import { motion } from "framer-motion"
import { MessageCircle, Phone } from "lucide-react"

const slideIn = {
  initial: { opacity: 0, x: -80 },
  animate: { opacity: 1, x: 0 },
  transition: { type: "spring" as const, damping: 20, stiffness: 200 },
}

export function FloatingButtons() {
  return (
    <div className="fixed bottom-8 left-8 z-50 flex flex-col-reverse gap-3">
      <motion.a
        href="https://wa.me/9107942694352?text=Hi%20The%20Urban%20Mango"
        target="_blank"
        rel="noopener noreferrer"
        {...slideIn}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 text-white shadow-xl hover:bg-emerald-600 hover:shadow-2xl transition-all"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>
      <motion.a
        href="tel:07942694352"
        {...slideIn}
        transition={{
          delay: 0.1,
          type: "spring",
          damping: 20,
          stiffness: 200,
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl hover:bg-primary-dark hover:shadow-2xl transition-all"
        aria-label="Call us"
      >
        <Phone className="h-6 w-6" />
      </motion.a>
    </div>
  )
}
