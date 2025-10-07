"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { Train, Bus, Car, Mic } from "lucide-react"
import { motion } from "framer-motion"

const modes = [
  { key: "car", label: "Personal Vehicle", Icon: Car },
  { key: "train", label: "Train", Icon: Train },
  { key: "bus", label: "Bus", Icon: Bus },
  { key: "ride", label: "Ride Sharing", Icon: Car },
] as const

export function SearchForm() {
  const router = useRouter()
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const todayStr = new Date().toISOString().split("T")[0]
  const [date, setDate] = useState(todayStr)
  const [mode, setMode] = useState<(typeof modes)[number]["key"]>("car")
  const [isHotel, setIsHotel] = useState(false)
  const [hotelLocation, setHotelLocation] = useState("")
  const [errors, setErrors] = useState<{ from?: string; to?: string; date?: string; hotelLocation?: string }>({})
  const [listening, setListening] = useState(false)
  // @ts-expect-error Web Speech API is not typed by default
  const recognitionRef = useState<typeof window.SpeechRecognition | any>(null)[0]

  function ensureRecognition() {
    // @ts-expect-error vendor prefixes
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) return null
    const rec = new SR()
    rec.lang = "en-IN"
    rec.interimResults = false
    rec.maxAlternatives = 1
    return rec
  }

  function parseUtterance(text: string) {
    const t = text.toLowerCase()
    // hotels in Manali from Oct 10 to Oct 12
    const hotelMatch = t.match(/hotels? in ([a-z\s]+)( from ([a-z0-9\s]+))?( to ([a-z0-9\s]+))?/)
    if (hotelMatch) {
      setIsHotel(true)
      setHotelLocation(hotelMatch[1].trim().replace(/\s+/g, " "))
      return
    }
    // find rides from mumbai to pune on oct 12
    const rideMatch = t.match(/from ([a-z\s]+) to ([a-z\s]+)/)
    if (rideMatch) {
      setIsHotel(false)
      setFrom(rideMatch[1].trim())
      setTo(rideMatch[2].trim())
    }
  }

  function onMic() {
    const rec = ensureRecognition()
    if (!rec) {
      alert("Voice recognition not supported in this browser.")
      return
    }
    if (listening) {
      rec.stop?.()
      setListening(false)
      return
    }
    setListening(true)
    rec.onresult = (e: any) => {
      const result = e.results?.[0]?.[0]?.transcript
      if (result) parseUtterance(result)
      setListening(false)
    }
    rec.onerror = () => setListening(false)
    rec.onend = () => setListening(false)
    rec.start()
  }

  function validateRides() {
    const e: typeof errors = {}
    if (!from.trim()) e.from = "Please enter a start location."
    if (!to.trim()) e.to = "Please enter a destination."
    if (!date) e.date = "Please select a date."
    if (date) {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const chosen = new Date(date)
      if (chosen < today) e.date = "Please select today or a future date."
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validateHotel() {
    const e: typeof errors = {}
    if (!hotelLocation.trim()) e.hotelLocation = "Please select a location."
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function goTo(path: string) {
    const qs = new URLSearchParams({ from, to, date, mode }).toString()
    router.push(`${path}?${qs}`)
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (isHotel) {
      if (!validateHotel()) return
      const qs = new URLSearchParams({ location: hotelLocation }).toString()
      router.push(`/hotels?${qs}`)
      return
    }
    if (!validateRides()) return
    goTo("/rides")
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <Card className="border-muted">
        <CardHeader className="flex items-center justify-between">
          <CardTitle className="text-pretty">Search trips</CardTitle>
          <button
            type="button"
            onClick={onMic}
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-all shadow-[0_3px_0_theme(colors.border)] hover:-translate-y-[1px] active:translate-y-[1px]"
            aria-pressed={listening}
            aria-label="Voice search"
            title="Voice search"
          >
            <Mic className={`h-4 w-4 ${listening ? "text-primary" : ""}`} aria-hidden />
            <span className="hidden sm:inline">{listening ? "Listening…" : "Speak"}</span>
          </button>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {!isHotel && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="from">Start location</Label>
                  <Input
                    id="from"
                    placeholder="e.g., Mumbai"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    aria-invalid={!!errors.from}
                    aria-describedby={errors.from ? "from-error" : undefined}
                  />
                  {errors.from && (
                    <p id="from-error" className="text-sm text-destructive">
                      {errors.from}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="to">Destination</Label>
                  <Input
                    id="to"
                    placeholder="e.g., Pune"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    aria-invalid={!!errors.to}
                    aria-describedby={errors.to ? "to-error" : undefined}
                  />
                  {errors.to && (
                    <p id="to-error" className="text-sm text-destructive">
                      {errors.to}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date">Travel date</Label>
                  <Input
                    id="date"
                    type="date"
                    min={todayStr}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? "date-error" : undefined}
                  />
                  {errors.date && (
                    <p id="date-error" className="text-sm text-destructive">
                      {errors.date}
                    </p>
                  )}
                </div>
              </>
            )}

            {isHotel && (
              <div className="space-y-2 md:col-span-3">
                <Label htmlFor="hotel-location">Select location</Label>
                <Input
                  id="hotel-location"
                  placeholder="e.g., Goa"
                  value={hotelLocation}
                  onChange={(e) => setHotelLocation(e.target.value)}
                  aria-invalid={!!errors.hotelLocation}
                  aria-describedby={errors.hotelLocation ? "hotel-location-error" : undefined}
                />
                {errors.hotelLocation && (
                  <p id="hotel-location-error" className="text-sm text-destructive">
                    {errors.hotelLocation}
                  </p>
                )}
              </div>
            )}

            {!isHotel && (
              <div className="md:col-span-3">
                <div className="flex flex-wrap gap-2">
                  {modes.map((m) => {
                    const active = m.key === mode
                    const Icon = m.Icon
                    return (
                      <button
                        key={m.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMode(m.key)}
                        className={cn(
                          "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm transition-all shadow-[0_3px_0_theme(colors.border)] hover:-translate-y-[1px] active:translate-y-[1px]",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-card hover:bg-accent hover:text-accent-foreground",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                        {m.label}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 md:col-span-3 md:flex-row md:items-center">
              <Button
                type="submit"
                className="shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
              >
                {isHotel ? "Search Hotels" : "Find Rides"}
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setErrors({})
                  if (isHotel) {
                    setIsHotel(false)
                  } else {
                    setIsHotel(true)
                  }
                }}
                className="shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
              >
                {isHotel ? "Find Rides" : "Find Hotel"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
