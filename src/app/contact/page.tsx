"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Image from "next/image"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  ExternalLink,
  Navigation,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Globe,
  Camera,
  Music,
  Video,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeader } from "@/components/common/section-header"
import { MapEmbed } from "@/components/common/map-embed"
import { CTABanner } from "@/components/common/cta-banner"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import { faqs } from "@/data/faq"

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactForm = z.infer<typeof contactSchema>

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Address",
    content: "Bani Park, Jaipur, Rajasthan 302016, India",
    action: {
      label: "Get Directions",
      href: "https://maps.google.com/?q=26.9124,75.7873",
      icon: Navigation,
    },
  },
  {
    icon: Phone,
    title: "Phone",
    content: "07942 694352",
    action: {
      label: "Call Now",
      href: "tel:07942694352",
      icon: Phone,
    },
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@theurbanmango.com",
    action: {
      label: "Send Email",
      href: "mailto:info@theurbanmango.com",
      icon: Mail,
    },
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Open 24 Hours · Every Day",
    details: [
      "Check-in: 2:00 PM",
      "Check-out: 12:00 PM",
      "Front Desk: 24/7",
      "Restaurant: 7:00 AM - 10:30 PM",
      "Room Service: 24 Hours",
    ],
  },
]

const socialLinks = [
  { icon: Globe, href: "#", label: "Facebook", color: "hover:text-blue-600" },
  { icon: Camera, href: "#", label: "Instagram", color: "hover:text-pink-600" },
  { icon: MessageCircle, href: "#", label: "Twitter", color: "hover:text-sky-500" },
  { icon: Video, href: "#", label: "YouTube", color: "hover:text-red-600" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className="min-h-screen">
      <section className="relative h-[60vh] min-h-[420px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
          alt="Contact The Urban Mango"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <Badge className="mb-6 px-5 py-1.5 text-xs uppercase tracking-[0.2em] bg-white/10 text-white border-white/20 backdrop-blur-sm">
            Connect With Us
          </Badge>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            We&apos;d love to hear from you
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-16"
          >
            {contactInfo.map((info, i) => {
              const Icon = info.icon
              return (
                <motion.div key={info.title} variants={itemVariants}>
                  <Card className="h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <CardContent className="p-6 lg:p-8">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-heading font-bold text-base mb-1">
                        {info.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {info.content}
                      </p>
                      {info.details && (
                        <ul className="space-y-1.5 mb-4">
                          {info.details.map((d) => (
                            <li
                              key={d}
                              className="text-xs text-muted-foreground flex items-center gap-2"
                            >
                              <span className="h-1 w-1 rounded-full bg-primary/60" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      )}
                      {info.action && (
                        <a
                          href={info.action.href}
                          target={
                            info.action.href.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            info.action.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-full"
                          >
                            <info.action.icon className="h-3.5 w-3.5" />
                            {info.action.label}
                          </Button>
                        </a>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="space-y-6">
                <div>
                  <Badge
                    variant="secondary"
                    className="px-4 py-1 text-xs uppercase tracking-widest mb-4"
                  >
                    Send a Message
                  </Badge>
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-2">
                    We&apos;re Here to Help
                  </h2>
                  <p className="text-muted-foreground">
                    Have a question, special request, or just want to say
                    hello? Drop us a message and we&apos;ll get back to you
                    within 24 hours.
                  </p>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800"
                  >
                    <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
                        Message sent successfully!
                      </p>
                      <p className="text-xs text-emerald-600/80 dark:text-emerald-400/80">
                        We&apos;ll get back to you within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                )}

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Name <span className="text-destructive">*</span>
                      </label>
                      <Input
                        placeholder="Your full name"
                        {...register("name")}
                        className={cn(errors.name && "border-destructive")}
                      />
                      {errors.name && (
                        <p className="text-xs text-destructive">
                          {errors.name.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Email <span className="text-destructive">*</span>
                      </label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        {...register("email")}
                        className={cn(errors.email && "border-destructive")}
                      />
                      {errors.email && (
                        <p className="text-xs text-destructive">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Phone <span className="text-destructive">*</span>
                      </label>
                      <Input
                        type="tel"
                        placeholder="+91 98765 43210"
                        {...register("phone")}
                        className={cn(errors.phone && "border-destructive")}
                      />
                      {errors.phone && (
                        <p className="text-xs text-destructive">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Subject <span className="text-destructive">*</span>
                      </label>
                      <Input
                        placeholder="What's this about?"
                        {...register("subject")}
                        className={cn(errors.subject && "border-destructive")}
                      />
                      {errors.subject && (
                        <p className="text-xs text-destructive">
                          {errors.subject.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">
                      Message <span className="text-destructive">*</span>
                    </label>
                    <Textarea
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      {...register("message")}
                      className={cn(errors.message && "border-destructive")}
                    />
                    {errors.message && (
                      <p className="text-xs text-destructive">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="rounded-full shadow-lg shadow-primary/25"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              <div className="rounded-2xl border border-border/50 bg-muted/30 p-6 lg:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="font-heading font-bold text-lg">
                    Connect With Us
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Follow us on social media for travel tips, stunning photos,
                  and exclusive offers.
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/60 text-muted-foreground transition-all hover:border-primary/30 hover:bg-primary/5",
                        social.color
                      )}
                      aria-label={social.label}
                    >
                      <social.icon className="h-4 w-4" />
                      <span className="text-sm font-medium">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border/50 bg-muted/30 p-6 lg:p-8">
                <div className="flex items-center gap-2 mb-6">
                  <MessageCircle className="h-5 w-5 text-emerald-500" />
                  <h3 className="font-heading font-bold text-lg">
                    Quick Reply
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Prefer instant messaging? Reach us on WhatsApp for quick
                  queries and booking assistance.
                </p>
                <a
                  href="https://wa.me/9107942694352?text=Hi%20The%20Urban%20Mango"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="default"
                    className="rounded-full bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/25"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <MapEmbed />
      </section>

      <section className="py-16 lg:py-20 section-gradient">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="FAQ"
            title="Frequently Asked Questions"
            description="Find quick answers to common questions about your stay at The Urban Mango."
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border-border/50"
                >
                  <AccordionTrigger className="text-left font-heading font-semibold text-base hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-10 text-center"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Still have questions? We&apos;re happy to help.
            </p>
            <a href="tel:07942694352">
              <Button variant="outline" className="rounded-full">
                <Phone className="h-4 w-4" />
                Call Us: 07942 694352
              </Button>
            </a>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </div>
  )
}
