"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, CheckCircle2, Images, Info } from "lucide-react"
import { BookingDetailsDialog } from "./booking-details-dialog"
import { formatInr } from "@/lib/currency"
import React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ARVRPreview } from "@/components/ar-vr-preview"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Cable as Cube } from "lucide-react"

export type HotelCardSearchProps = {
  hotel: {
    id: string
    name: string
    image: string
    price: number
    rating: number
    city?: string
    photos?: string[]
    facilities?: string[]
    reviews?: Array<{ user: string; rating: number; comment: string }>
    modelSrc?: string // added modelSrc to Hotel type
  }
  onBookPay: (details: { name: string; govId: string; guests: number }) => void
}

export function HotelCardSearch({ hotel, onBookPay }: HotelCardSearchProps) {
  const [open, setOpen] = React.useState(false)
  const [arOpen, setArOpen] = React.useState(false)
  const [detailOpen, setDetailOpen] = React.useState(false)
  const [isArFull, setIsArFull] = React.useState(false) // fullscreen toggle for AR modal

  const city =
    hotel.city ||
    (hotel?.name?.toLowerCase().includes("jaipur")
      ? "Jaipur"
      : hotel?.name?.toLowerCase().includes("pune")
        ? "Pune"
        : "India")

  const poster =
    city === "Jaipur" ? "/3d-posters/jaipur.jpg" : city === "Pune" ? "/3d-posters/pune.jpg" : "/3d-posters/india.jpg"

  const modelSrc: string = hotel.modelSrc || "/assets/3d/duck.glb"

  const facilities = hotel.facilities || ["Free Wi‑Fi", "24x7 Front Desk", "Complimentary Breakfast", "Airport Shuttle"]
  const photos = hotel.photos || [hotel.image, "/hotel-photo.jpg"]
  const reviews = hotel.reviews || [
    { user: "Aarav", rating: 4.5, comment: "Great location and courteous staff. Rooms were clean and comfy." },
    { user: "Isha", rating: 4.2, comment: "Breakfast spread was nice. Check‑in was quick and easy." },
    { user: "Rohan", rating: 4.7, comment: "Excellent value for money. Would recommend for weekend trips." },
  ]

  const description = hotel.name.toLowerCase().includes("mumbai")
    ? "Located in the heart of Mumbai, close to Marine Drive and Gateway of India."
    : hotel.name.toLowerCase().includes("goa")
      ? "Beachfront property with private cottages and sunset views."
      : hotel.name.toLowerCase().includes("manali")
        ? "Nestled in the Himalayas with snow views and trekking trails nearby."
        : city === "Jaipur"
          ? "Heritage-inspired stay near Hawa Mahal and vibrant local bazaars."
          : city === "Pune"
            ? "Convenient city hub close to dining, shopping, and transit."
            : "Comfortable stay with easy access to local attractions."

  const cardRef = React.useRef<HTMLDivElement | null>(null)
  React.useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0")
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="opacity-0 translate-y-2 transition-all duration-700 ease-out will-change-transform h-full"
    >
      <Card
        className="group relative flex h-full flex-col rounded-xl border border-white/10 bg-background/40 backdrop-blur
                   transition-transform duration-300 ease-out hover:scale-[1.03] hover:shadow-xl hover:shadow-primary/20 overflow-hidden"
      >
        <CardHeader
          className="cursor-pointer pb-2"
          onClick={() => setDetailOpen(true)}
          aria-label={`View details for ${hotel.name}`}
        >
          <CardTitle className="text-pretty flex items-center gap-2">
            <Info className="h-4 w-4 text-muted-foreground" aria-hidden />
            {hotel.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3 cursor-pointer flex-1" onClick={() => setDetailOpen(true)}>
          <div className="relative w-full h-40 overflow-hidden rounded-md bg-muted">
            {hotel.rating >= 4.6 ? (
              <div className="absolute top-2 right-2 z-10">
                <Badge className="bg-emerald-500/90 text-white shadow">
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                  Verified
                </Badge>
              </div>
            ) : null}
            <Image
              src={hotel.image || "/placeholder.svg"}
              alt={`${hotel.name} preview`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Per night</div>
            <div className="font-semibold">{formatInr(hotel.price)}</div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Star className="h-4 w-4 text-yellow-500" aria-hidden="true" />
            <span className="sr-only">Rating</span>
            <span>{hotel.rating.toFixed(1)}</span>
          </div>
        </CardContent>

        <CardFooter className="mt-auto pt-2 px-4 pb-4">
          <div className="w-full rounded-md border border-border bg-background/40 p-3">
            <div className="flex items-center justify-center gap-3">
              {/* 3D icon stays compact */}
              <Button
                variant="secondary"
                size="icon"
                className="h-10 w-10 shrink-0"
                onClick={() => setArOpen(true)}
                aria-label="3D/AR Preview"
              >
                <Cube className="h-4 w-4" />
              </Button>

              {/* Centered action pair with identical styles */}
              <div className="flex w-full max-w-[480px] items-center justify-center gap-3">
                <Button
                  className="h-10 flex-1 px-4 rounded-md font-medium text-nowrap transition-colors"
                  onClick={() => setDetailOpen(true)}
                >
                  <Images className="h-4 w-4 mr-2" />
                  View Details
                </Button>
                <Button
                  className="h-10 flex-1 px-4 rounded-md font-medium text-nowrap transition-colors"
                  onClick={() => setOpen(true)}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </CardFooter>

        <Dialog open={arOpen} onOpenChange={setArOpen}>
          <DialogContent className={`${isArFull ? "max-w-screen w-[98vw] h-[90vh]" : "max-w-5xl w-full"} p-4`}>
            <DialogHeader className="flex flex-row items-center justify-between">
              <DialogTitle>Preview: {hotel.name}</DialogTitle>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsArFull((v) => !v)}
                  className="px-3 py-1 rounded border text-sm hover:bg-accent"
                  aria-pressed={isArFull}
                >
                  {isArFull ? "Exit Full Screen" : "Full Screen"}
                </button>
              </div>
            </DialogHeader>

            <div className={`${isArFull ? "max-h-[75vh]" : "max-h-[60vh]"} overflow-y-auto`}>
              <ARVRPreview key={hotel.id} src={modelSrc} city={city} poster={poster} />
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="text-pretty">
                {hotel.name} • {city}
              </DialogTitle>
            </DialogHeader>

            <p className="text-sm text-muted-foreground mb-3">{description}</p>

            <div className="grid grid-cols-3 gap-2">
              {photos.slice(0, 6).map((src, idx) => (
                <div key={src + idx} className="relative h-24 w-full overflow-hidden rounded-md bg-muted">
                  <Image
                    src={src || "/placeholder.svg?height=120&width=180&query=hotel photo"}
                    alt={`${hotel.name} photo ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 33vw, 180px"
                  />
                </div>
              ))}
            </div>

            <Separator className="my-3" />

            <div>
              <h4 className="text-sm font-medium mb-2">Facilities</h4>
              <div className="flex flex-wrap gap-2">
                {facilities.map((f) => (
                  <Badge key={f} variant="secondary" className="whitespace-nowrap">
                    <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-500" />
                    {f}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator className="my-3" />

            <div className="space-y-3">
              <h4 className="text-sm font-medium">What guests are saying</h4>
              {reviews.map((r, i) => (
                <div key={r.user + i} className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{r.user.slice(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{r.user}</span>
                      <div className="flex items-center text-xs text-muted-foreground gap-1">
                        <Star className="h-3 w-3 text-yellow-500" aria-hidden />
                        {r.rating.toFixed(1)}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        <BookingDetailsDialog
          open={open}
          onOpenChange={setOpen}
          onConfirm={(details) => {
            setOpen(false)
            onBookPay(details)
          }}
        />
      </Card>
    </div>
  )
}
