"use client"

import Link from "next/link"
import { SearchForm } from "@/components/search-form"
import { RouteCard } from "@/components/route-card"
import { Train, Bus, Car } from "lucide-react"
import { useRequireAuth, useAuth } from "@/hooks/use-auth"
import { FAQSection } from "@/components/faq-section"
import { SiteFooter } from "@/components/site-footer"
import { motion } from "framer-motion"
import { AIRecommendations } from "@/components/ai-recommendations"

const suggested = [
  {
    title: "Delhi → Jaipur (NH48)",
    subtitle: "Car • Minimal stops",
    price: "₹1,799",
    duration: "5h 30m",
    Icon: Car,
    recommended: true,
    meta: [{ label: "Stops", value: "2" }],
    ecoFriendly: true,
    co2Kg: 28,
    mode: "car",
    from: "Delhi",
    to: "Jaipur",
  },
  {
    title: "Mumbai → Pune (Expressway)",
    subtitle: "Car • Fastest",
    price: "₹1,299",
    duration: "3h 00m",
    Icon: Car,
    meta: [{ label: "Tolls", value: "Yes" }],
    ecoFriendly: false,
    co2Kg: 32,
    mode: "car",
    from: "Mumbai",
    to: "Pune",
  },
  {
    title: "Bengaluru → Mysuru",
    subtitle: "Train • Scenic",
    price: "₹899",
    duration: "3h 30m",
    Icon: Train,
    meta: [{ label: "Stops", value: "6" }],
    ecoFriendly: true,
    co2Kg: 12,
    mode: "train",
    from: "Bengaluru",
    to: "Mysuru",
  },
  {
    title: "Chennai → Pondicherry",
    subtitle: "Bus • Budget",
    price: "₹699",
    duration: "4h 15m",
    Icon: Bus,
    meta: [{ label: "Seats", value: "40+" }],
    ecoFriendly: true,
    co2Kg: 18,
    mode: "bus",
    from: "Chennai",
    to: "Pondicherry",
  },
] as const

export default function HomePage() {
  useRequireAuth()
  const todayStr = new Date().toISOString().split("T")[0]
  const { user } = useAuth()

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden rounded-md">
        <div className="relative h-64 w-full md:h-80">
          <img
            src="/images/hero.jpg"
            alt="Collage of scenic travel destinations"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="p-6 md:p-8"
            >
              <h1 className="text-balance text-3xl font-semibold md:text-4xl">
                {user ? `Plan trips across India, ${user.name}` : "Plan trips across India"}
              </h1>
              <p className="mt-1 text-muted-foreground">
                Search routes, compare rides and hotels, and pay in INR with UPI support.
              </p>
              <div className="mt-4 flex gap-2">
                <a
                  href="#search"
                  className="inline-flex items-center rounded-md border bg-primary px-4 py-2 text-primary-foreground transition-transform shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] hover:scale-[1.02] active:translate-y-[2px]"
                >
                  Plan a trip
                </a>
                <a
                  href="#suggested"
                  className="inline-flex items-center rounded-md border px-4 py-2 transition-transform shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] hover:scale-[1.02] active:translate-y-[2px]"
                >
                  See suggestions
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="space-y-6">
        <section id="search" className="space-y-2">
          <h2 className="sr-only">Search</h2>
        </section>

        <SearchForm />

        {/* AI Recommendations */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">AI-powered trip ideas</h2>
          <AIRecommendations />
        </section>

        <section id="suggested" className="space-y-3">
          <h2 className="text-lg font-semibold">Suggested routes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.map((r) => {
              const qs = new URLSearchParams({
                from: r.from,
                to: r.to,
                mode: r.mode,
                date: todayStr,
              }).toString()
              return (
                <Link key={r.title} href={`/rides?${qs}`} className="block focus:outline-none">
                  <RouteCard {...r} />
                </Link>
              )
            })}
          </div>
        </section>

        <FAQSection />
      </div>
      <SiteFooter />
    </>
  )
}
