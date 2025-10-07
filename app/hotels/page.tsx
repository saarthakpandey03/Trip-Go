"use client"
import { useSearchParams } from "next/navigation"
import { useBookings } from "@/hooks/use-bookings"
import { useRequireAuth, useAuth } from "@/hooks/use-auth"
import { useState } from "react"
import { HotelSearch } from "@/components/hotel-search"
import { AIQuickTips } from "@/components/ai-quick-tips"

type Review = {
  user: string
  rating: number
  comment: string
  avatar?: string
}

type Hotel = {
  id: string
  name: string
  city: string
  price: number
  rating: number
  img: string
  minCost?: boolean
  reviews: Review[]
}

const HOTELS: Hotel[] = [
  {
    id: "h1",
    name: "Koregaon Park Suites",
    city: "Pune",
    price: 2499,
    rating: 4.5,
    img: "/koregaon-park-suites.jpg",
    minCost: true,
    reviews: [
      { user: "Karan", rating: 5, comment: "Excellent location in KP!", avatar: "/diverse-avatars.png" },
      { user: "Aisha", rating: 4, comment: "Clean rooms and friendly staff." },
    ],
  },
  {
    id: "h2",
    name: "Shivaji Nagar Residency",
    city: "Pune",
    price: 1799,
    rating: 4.2,
    img: "/shivaji-nagar-residency.jpg",
    reviews: [
      { user: "Vikram", rating: 4, comment: "Central location, helpful staff.", avatar: "/diverse-avatars.png" },
      { user: "Sneha", rating: 4, comment: "Spacious rooms, fast Wi‑Fi." },
    ],
  },
  {
    id: "h3",
    name: "Pink City Haveli",
    city: "Jaipur",
    price: 2999,
    rating: 4.7,
    img: "/pink-city-haveli.jpg",
    reviews: [
      { user: "Dev", rating: 5, comment: "Loved the interiors and service.", avatar: "/diverse-avatars.png" },
      { user: "Pooja", rating: 4, comment: "Near old city, great vibe." },
    ],
  },
  {
    id: "h4",
    name: "Amer Fort View Hotel",
    city: "Jaipur",
    price: 2799,
    rating: 4.4,
    img: "/amer-fort-view-hotel.jpg",
    reviews: [
      { user: "Neeraj", rating: 4, comment: "Spectacular fort views." },
      { user: "Ritu", rating: 4, comment: "Comfortable and quiet." },
    ],
  },
]

function nightsBetween(checkIn: string, checkOut: string) {
  try {
    const d1 = new Date(checkIn)
    const d2 = new Date(checkOut)
    const ms = d2.getTime() - d1.getTime()
    return Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)))
  } catch {
    return 1
  }
}

export default function HotelsPage() {
  useRequireAuth()
  const { user } = useAuth()
  const sp = useSearchParams()
  const from = sp.get("from") || ""
  const to = sp.get("to") || ""
  const date = sp.get("date") || ""
  const { add } = useBookings()

  const dateOk = (() => {
    if (!date) return false
    const d = new Date(date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return d >= today
  })()

  const [openFor, setOpenFor] = useState<string | null>(null)
  const [checkIn, setCheckIn] = useState(date)
  const [checkOut, setCheckOut] = useState(date)
  const [guests, setGuests] = useState(1)
  const [idProof, setIdProof] = useState("")

  const onConfirm = (h: Hotel) => {
    const nights = nightsBetween(checkIn, checkOut)
    add({
      id: `hotel-${h.id}-${checkIn}`,
      type: "hotel",
      title: h.name,
      subtitle: `${h.city}, India`,
      date: `${checkIn} → ${checkOut}`,
      quantity: nights,
      priceINR: h.price * nights,
      image: h.img,
      meta: { from, to, guests, idProof, checkIn, checkOut },
    })
    setOpenFor(null)
  }

  return (
    <div className="space-y-6">
      <section className="space-y-1">
        <h1 className="text-2xl font-semibold text-balance">{user ? `Hi ${user.name}, find a stay` : "Hotels"}</h1>
        <p className="text-muted-foreground">Search and view available hotels instantly.</p>
      </section>

      <AIQuickTips contextNotes={from && to ? `Hotel ideas for ${to}` : "Hotel ideas"} />

      {/* Show hotel form only after clicking Find Hotel, then show results */}
      <HotelSearch />
    </div>
  )
}
