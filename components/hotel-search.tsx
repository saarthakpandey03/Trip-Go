"use client"

import React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { HotelCardSearch } from "./hotel-card-search"
import { formatInr } from "@/lib/currency"

type Hotel = {
  id: string
  name: string
  image: string
  price: number // per night
  rating: number
  city?: string
  photos?: string[]
  facilities?: string[]
  reviews?: Array<{ user: string; rating: number; comment: string }>
}

function todayISO() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const dd = String(d.getDate()).padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

export function HotelSearch() {
  const [open, setOpen] = React.useState(false)
  const [location, setLocation] = React.useState("")
  const [checkIn, setCheckIn] = React.useState(todayISO())
  const [checkOut, setCheckOut] = React.useState(todayISO())
  const [guests, setGuests] = React.useState(1)
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<Hotel[]>([])
  const router = useRouter()
  const sp = useSearchParams()

  const locParam = sp.get("location") ?? ""
  const ciParam = sp.get("checkin") ?? todayISO()
  const coParam = sp.get("checkout") ?? ciParam
  const gParamRaw = sp.get("guests")
  const gParam = gParamRaw ? Number(gParamRaw) : 1
  const validGuests = Number.isFinite(gParam) && gParam > 0 ? gParam : 1
  const paramKey = `${locParam}|${ciParam}|${coParam}|${validGuests}`
  const appliedRef = React.useRef<string | null>(null)

  const runSearch = React.useCallback(async (loc: string, ci: string, co: string, g: number) => {
    setError(null)
    const t = new Date(todayISO())
    const inDate = new Date(ci)
    const outDate = new Date(co)
    if (isNaN(inDate.getTime()) || isNaN(outDate.getTime())) {
      setError("Please select valid dates.")
      return
    }
    if (inDate < t || outDate < t) {
      setError("Dates cannot be in the past.")
      return
    }
    if (outDate < inDate) {
      setError("Check-out cannot be before check-in.")
      return
    }
    if (!loc.trim()) {
      setError("Please enter a location.")
      return
    }
    if (g < 1) {
      setError("Number of guests must be at least 1.")
      return
    }

    setLoading(true)
    await new Promise((r) => setTimeout(r, 600))

    const city = loc.trim()
    const photosJaipur = ["/jaipur-hotel.jpg", "/rajasthan-decor.jpg", "/modern-hotel-exterior.png"]
    const photosPune = ["/pune-hotel.jpg", "/maharashtra-view.jpg", "/hotel-lounge.jpg"]
    const photosGeneric = ["/comfortable-hotel-room.png", "/elegant-hotel-lobby.png", "/modern-hotel-exterior.png"]

    const mock: Hotel[] = [
      {
        id: "htl-101",
        name: `${city} Residency`,
        image: photosGeneric[0],
        price: 2499,
        rating: 4.3,
        city,
        photos: city.toLowerCase().includes("jaipur")
          ? photosJaipur
          : city.toLowerCase().includes("pune")
            ? photosPune
            : photosGeneric,
        facilities: ["Free Wi‑Fi", "Complimentary Breakfast", "Airport Shuttle"],
        reviews: [
          { user: "Aarav", rating: 4.5, comment: "Great location and courteous staff. Rooms were clean and comfy." },
          { user: "Meera", rating: 4.1, comment: "Nice ambience. Value for money." },
        ],
      },
      {
        id: "htl-202",
        name: `Hotel ${city} Grand`,
        image: photosGeneric[1],
        price: 3499,
        rating: 4.6,
        city,
        photos: city.toLowerCase().includes("jaipur")
          ? ["/jaipur-hotel.jpg", "/hotel-lounge.jpg", "/elegant-hotel-lobby.png"]
          : photosGeneric,
        facilities: ["Pool", "Gym Access", "24x7 Front Desk"],
        reviews: [
          { user: "Riya", rating: 4.6, comment: "Loved the pool and breakfast spread." },
          { user: "Aditya", rating: 4.4, comment: "Quick check‑in. Great service." },
        ],
      },
      {
        id: "htl-303",
        name: `${city} Palace`,
        image: photosGeneric[2],
        price: 1899,
        rating: 4.1,
        city,
        photos: city.toLowerCase().includes("pune") ? photosPune : photosGeneric,
        facilities: ["In‑room Dining", "City View", "Late Checkout"],
        reviews: [
          { user: "Ishan", rating: 4.0, comment: "Good budget option near center." },
          { user: "Priya", rating: 4.2, comment: "Nice view and clean rooms." },
        ],
      },
    ]
    setResults(mock)
    setLoading(false)
  }, [])

  const onSearch = async () => {
    await runSearch(location, checkIn, checkOut, guests)
  }

  React.useEffect(() => {
    if (!locParam) return
    if (appliedRef.current === paramKey) return
    appliedRef.current = paramKey

    if (!open) setOpen(true)
    if (location !== locParam) setLocation(locParam)
    if (checkIn !== ciParam) setCheckIn(ciParam)
    if (checkOut !== coParam) setCheckOut(coParam)
    if (guests !== validGuests) setGuests(validGuests)

    // trigger search with incoming params once per paramKey
    runSearch(locParam, ciParam, coParam, validGuests)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramKey, runSearch])

  return (
    <section className="w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-pretty">{location ? `Hotels in ${location}` : "Hotels"}</h2>
          <p className="text-sm text-muted-foreground">Enter your details to search and view available hotels.</p>
        </div>
        <Button onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="hotel-search-form">
          {open ? "Hide Hotel Form" : "Find Hotel"}
        </Button>
      </div>

      <div
        id="hotel-search-form"
        className={[
          "transition-all duration-300 ease-out overflow-hidden",
          open ? "mt-4 max-h-[1000px] opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
        aria-hidden={!open}
      >
        <Card>
          <CardHeader>
            <CardTitle>Search Hotels</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-4">
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., Mumbai, Delhi"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-invalid={!!error && !location}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="checkin">Check-in</Label>
              <Input
                id="checkin"
                type="date"
                min={todayISO()}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="checkout">Check-out</Label>
              <Input
                id="checkout"
                type="date"
                min={checkIn || todayISO()}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="guests">Guests</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              />
            </div>
            <div className="md:col-span-4 flex items-center justify-between">
              <div role="status" aria-live="polite" className="text-sm text-red-600">
                {error}
              </div>
              <Button onClick={onSearch} disabled={loading}>
                {loading ? "Searching..." : "Search Hotels"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {results.length > 0 && (
        <div
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 transition-opacity duration-300"
          style={{ opacity: open ? 1 : 0 }}
        >
          {results.map((h) => (
            <HotelCardSearch
              key={h.id}
              hotel={h}
              onBookPay={(details) => {
                // Redirect to payment with total amount (simple: price for 1 night * guests)
                const total = h.price * guests
                const params = new URLSearchParams({
                  amount: String(total),
                  item: h.id,
                  name: details.name,
                  govId: details.govId,
                  guests: String(details.guests),
                })
                router.push(`/payment?${params.toString()}`)
              }}
            />
          ))}
        </div>
      )}

      {results.length === 0 && open && !loading && (
        <p className="mt-6 text-sm text-muted-foreground">Search to see available hotels in your selected location.</p>
      )}

      {results.length > 0 && (
        <div className="mt-2 text-sm text-muted-foreground">
          Prices shown are per night. Example: first result {formatInr(results[0].price)} per night.
        </div>
      )}
    </section>
  )
}

export default HotelSearch
