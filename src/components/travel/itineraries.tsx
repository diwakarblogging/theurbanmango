"use client"

import { motion } from "framer-motion"
import { Clock, MapPin, Sun } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SectionHeader } from "@/components/common/section-header"
import { itineraries } from "@/data/travelGuide"
import { cn } from "@/lib/utils"

export function Itineraries() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 section-gradient" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Plan Your Trip"
          title="Jaipur Itineraries"
          description="Handcrafted plans to help you make the most of your visit to the Pink City."
        />

        <Tabs defaultValue={itineraries[0].id} className="w-full">
          <div className="flex justify-center mb-10">
            <TabsList className="gap-2">
              {itineraries.map((itinerary) => (
                <TabsTrigger
                  key={itinerary.id}
                  value={itinerary.id}
                  className="px-6 py-2.5 text-sm font-medium rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {itinerary.duration}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {itineraries.map((itinerary) => (
            <TabsContent key={itinerary.id} value={itinerary.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-10">
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-3">
                    {itinerary.title}
                  </h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    {itinerary.description}
                  </p>
                </div>

                <div className="space-y-8">
                  {itinerary.days.map((day) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="relative"
                    >
                      <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-heading font-bold text-sm">
                          {day.day}
                        </div>
                        <div>
                          <span className="text-primary text-xs tracking-widest uppercase">
                            Day {day.day}
                          </span>
                          <h4 className="font-heading text-xl font-bold">
                            {day.title}
                          </h4>
                        </div>
                      </div>

                      <div className="relative pl-8 border-l-2 border-primary/20 space-y-6">
                        {day.activities.map((activity, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            className="relative"
                          >
                            <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full border-2 border-primary bg-background" />

                            <div className="bg-card border rounded-xl p-5 hover:shadow-md transition-shadow duration-300">
                              <div className="flex items-start gap-3">
                                <div className="flex items-center gap-2 shrink-0 pt-0.5">
                                  <Clock className="h-4 w-4 text-primary" />
                                  <span className="font-mono text-sm font-semibold text-primary whitespace-nowrap">
                                    {activity.time}
                                  </span>
                                </div>
                                <div>
                                  <h5 className="font-semibold text-foreground mb-1">
                                    {activity.activity}
                                  </h5>
                                  <p className="text-sm text-muted-foreground leading-relaxed">
                                    {activity.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
