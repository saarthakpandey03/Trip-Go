"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Train, Bus, Car, Route } from "lucide-react"
import { BookingModal } from "@/components/booking-modal"
import { useBookings } from "@/hooks/use-bookings"
import { formatINR } from "@/lib/utils"
import { useRequireAuth, useAuth } from "@/hooks/use-auth"
import { AIQuickTips } from "@/components/ai-quick-tips"

type Ride = {
  id: string
  driver: string
  car: string
  price: number
  seats: number
  rating: number
  time: string
}

type RailBus = {
  id: string
  name: string
  number?: string
  depart: string
  duration: string
  stops: number
  price: number
  seats: number
}

const RIDES: Ride[] = [
  { id: "r1", driver: "Arjun S.", car: "Hyundai i20", price: 799, seats: 3, rating: 4.7, time: "10:00 AM" },
  { id: "r2", driver: "Priya K.", car: "Maruti Swift", price: 599, seats: 2, rating: 4.4, time: "11:30 AM" },
  { id: "r3", driver: "Rohan M.", car: "Tata Nexon", price: 1299, seats: 4, rating: 4.9, time: "1:15 PM" },
  { id: "r4", driver: "Neha T.", car: "Honda City", price: 999, seats: 1, rating: 4.6, time: "3:45 PM" },
]

const TRAINS: RailBus[] = [
  {
    id: "t1",
    name: "Shatabdi Express",
    number: "12009",
    depart: "08:10",
    duration: "4h 45m",
    stops: 4,
    price: 1199,
    seats: 85,
  },
  {
    id: "t2",
    name: "Intercity Express",
    number: "12627",
    depart: "12:30",
    duration: "5h 10m",
    stops: 5,
    price: 999,
    seats: 40,
  },
]

const BUSES: RailBus[] = [
  { id: "b1", name: "Volvo AC Sleeper", depart: "09:00", duration: "6h 20m", stops: 3, price: 799, seats: 25 },
  { id: "b2", name: "Scania Semi-Sleeper", depart: "13:15", duration: "5h 55m", stops: 2, price: 899, seats: 30 },
]

const onTheWayHotels = [
  {
    id: "hw1",
    title: "Express Inn, Khandala",
    city: "Khandala",
    image: "/express-inn-khandala.jpg",
    price: 2499,
    rating: 4.4,
  },
  {
    id: "hw2",
    title: "Deccan View, Lonavala",
    city: "Lonavala",
    image: "/hotel-deccan-view-lonavala.jpg",
    price: 2899,
    rating: 4.6,
  },
]

export default function RidesPage() {
  useRequireAuth()
  const { user } = useAuth()
  const sp = useSearchParams()
  const from = sp.get("from") || ""
  const to = sp.get("to") || ""
  const date = sp.get("date") || ""
  const { add } = useBookings()

  const [sort, setSort] = useState<"price" | "time" | "rating">("price")
  const [maxPrice, setMaxPrice] = useState<number | "all">("all")
  const [activeTab, setActiveTab] = useState<"train" | "bus" | "car" | "personal">((sp.get("mode") as any) || "car")

  const dateOk = (() => {
    if (!date) return false
    const d = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return d >= today
  })()

  const rides = useMemo(() => {
    let data = [...RIDES]
    if (maxPrice !== "all") data = data.filter((r) => r.price <= maxPrice)
    data.sort((a, b) => {
      if (sort === "price") return a.price - b.price
      if (sort === "rating") return b.rating - a.rating
      const ah = Number.parseInt(a.time)
      const bh = Number.parseInt(b.time)
      return ah - bh
    })
    return data
  }, [sort, maxPrice])

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
      <section className="space-y-1">
        <h1 className="text-2xl font-semibold text-balance">
          {user ? `Hi ${user.name}, choose your route` : "Available routes"}
        </h1>
        <p className="text-muted-foreground">
          {from && to ? `${from} → ${to} on ${date || "—"}` : "Use search to refine results"}
        </p>
        {!dateOk && <p className="text-sm text-destructive">Please select today or a future date to book.</p>}
      </section>

      <AIQuickTips contextNotes={from && to ? `Route: ${from} → ${to}` : "Route tips"} />

      <Card>
        <CardHeader>
          <CardTitle>Filter & Sort</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Sort by</Label>
            <Select value={sort} onValueChange={(v: any) => setSort(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Choose sort" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="time">Time</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Max price</Label>
            <Select
              value={String(maxPrice)}
              onValueChange={(v: string) => setMaxPrice(v === "all" ? "all" : Number(v))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Max price" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">No limit</SelectItem>
                <SelectItem value="800">₹800</SelectItem>
                <SelectItem value="1000">₹1,000</SelectItem>
                <SelectItem value="1500">₹1,500</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={(v: any) => setActiveTab(v)} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="train" className="inline-flex items-center gap-2">
            <Train className="h-4 w-4" /> Train
          </TabsTrigger>
          <TabsTrigger value="bus" className="inline-flex items-center gap-2">
            <Bus className="h-4 w-4" /> Bus
          </TabsTrigger>
          <TabsTrigger value="car" className="inline-flex items-center gap-2">
            <Car className="h-4 w-4" /> Car
          </TabsTrigger>
          <TabsTrigger value="personal" className="inline-flex items-center gap-2">
            <Route className="h-4 w-4" /> Personal
          </TabsTrigger>
        </TabsList>

        {/* TRAIN */}
        <TabsContent value="train" className="mt-4 space-y-3">
          {TRAINS.map((t) => (
            <Card key={t.id} className="p-4">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <h3 className="font-medium text-pretty">
                    {t.name} {t.number ? `• ${t.number}` : ""}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Depart {t.depart} • Duration {t.duration} • Stops {t.stops}
                  </p>
                  <p className="text-sm">Seats available: {t.seats}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-semibold">{formatINR(t.price)}</p>
                  <BookingModal
                    trigger={
                      <Button
                        disabled={!dateOk}
                        className="shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
                      >
                        Select seats
                      </Button>
                    }
                    onConfirm={({ passengers, seats }) =>
                      add({
                        id: `train-${t.id}-${date}`,
                        type: "ride",
                        title: `${t.name} ${t.number || ""}`,
                        subtitle: `${from} → ${to}`,
                        date,
                        quantity: seats,
                        priceINR: t.price * seats,
                        passengers,
                        meta: { depart: t.depart, duration: t.duration, stops: t.stops },
                      })
                    }
                  />
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* BUS */}
        <TabsContent value="bus" className="mt-4 space-y-3">
          {BUSES.map((b) => (
            <Card key={b.id} className="p-4">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <h3 className="font-medium text-pretty">{b.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Depart {b.depart} • Duration {b.duration} • Stops {b.stops}
                  </p>
                  <p className="text-sm">Seats available: {b.seats}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-semibold">{formatINR(b.price)}</p>
                  <BookingModal
                    trigger={
                      <Button
                        disabled={!dateOk}
                        className="shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
                      >
                        Select seats
                      </Button>
                    }
                    onConfirm={({ passengers, seats }) =>
                      add({
                        id: `bus-${b.id}-${date}`,
                        type: "ride",
                        title: `${b.name}`,
                        subtitle: `${from} → ${to}`,
                        date,
                        quantity: seats,
                        priceINR: b.price * seats,
                        passengers,
                        meta: { depart: b.depart, duration: b.duration, stops: b.stops },
                      })
                    }
                  />
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        {/* CAR (ridesharing) - existing rides */}
        <TabsContent value="car" className="mt-4 space-y-3">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {rides.map((r) => (
              <Card key={r.id} className="flex items-center gap-4 p-4 transition-all">
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium text-pretty">
                    {r.driver} • {r.car}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Seats: {r.seats} • Rating: {r.rating} • {r.time}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="font-semibold">{formatINR(r.price)}</p>
                  <BookingModal
                    trigger={
                      <Button
                        disabled={!dateOk}
                        className="shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
                      >
                        Select seats
                      </Button>
                    }
                    onConfirm={({ passengers, seats }) =>
                      add({
                        id: `ride-${r.id}-${date}`,
                        type: "ride",
                        title: `${r.driver} • ${r.car}`,
                        subtitle: `${from} → ${to}`,
                        date,
                        quantity: seats,
                        priceINR: r.price * seats,
                        passengers,
                        meta: { depart: r.time },
                      })
                    }
                  />
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* PERSONAL VEHICLE - shortest route + hotels on the way */}
        <TabsContent value="personal" className="mt-4 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="h-5 w-5" />
                Shortest route summary
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Distance ~ 150 km • Estimated time 3h 5m • Fastest via Expressway
            </CardContent>
          </Card>

          <div>
            <h3 className="mb-2 text-sm font-medium">Hotels on the way</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {onTheWayHotels.map((h) => (
                <Card key={h.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium text-pretty">{h.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {h.city}, India • Rating {h.rating.toFixed(1)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-semibold">{formatINR(h.price)}</p>
                    <Button
                      disabled={!dateOk}
                      onClick={() =>
                        add({
                          id: `hotel-${h.id}-${date}`,
                          type: "hotel",
                          title: h.title,
                          subtitle: `${h.city}`,
                          date,
                          quantity: 1,
                          priceINR: h.price,
                          image: h.image,
                        })
                      }
                      className="shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
                    >
                      Add
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
