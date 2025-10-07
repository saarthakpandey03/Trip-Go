"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RatingStars } from "./rating-stars"
import { useBookings } from "@/hooks/use-bookings"
import { formatINR } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export type Hotel = {
  id: string
  name: string
  city: string
  priceINR: number
  rating: number
  feedback: string
  image: string
}

export function HotelCard({ hotel, date }: { hotel: Hotel; date: string }) {
  const { add } = useBookings()
  return (
    <Card className="overflow-hidden">
      <div className="relative h-40 w-full">
        <Image
          src={hotel.image || "/placeholder.svg"}
          alt={`${hotel.name} preview image`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={false}
        />
      </div>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="text-pretty">{hotel.name}</span>
          <Badge variant="secondary">{hotel.city}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <RatingStars rating={hotel.rating} />
        <p className="text-sm text-muted-foreground text-pretty">{hotel.feedback}</p>
        <p className="text-sm">
          <span className="font-medium">Price/night: </span>
          {formatINR(hotel.priceINR)}
        </p>
      </CardContent>
      <CardFooter className="flex justify-end">
        <Button
          onClick={() =>
            add({
              id: `hotel-${hotel.id}-${date}`,
              type: "hotel",
              title: hotel.name,
              subtitle: hotel.city,
              date,
              quantity: 1,
              priceINR: hotel.priceINR,
              image: hotel.image,
              meta: { nights: 1 },
            })
          }
        >
          Add to bookings
        </Button>
      </CardFooter>
    </Card>
  )
}
