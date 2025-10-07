"use client"

import { useBookings } from "@/hooks/use-bookings"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatINR } from "@/lib/utils"
import Image from "next/image"
import { Separator } from "@/components/ui/separator"
import { useRouter } from "next/navigation"
import { useRequireAuth } from "@/hooks/use-auth"

export default function TicketsPage() {
  useRequireAuth()
  const router = useRouter()
  const { items, remove } = useBookings()
  const unpaid = items.filter((i) => !i.paid)
  const total = unpaid.reduce((sum, i) => sum + i.priceINR, 0)

  const goPayAll = () => {
    const ids = unpaid.map((i) => i.id).join(",")
    router.push(`/payment?ids=${encodeURIComponent(ids)}`)
  }
  const goPayOne = (id: string) => {
    router.push(`/payment?ids=${encodeURIComponent(id)}`)
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Tickets & Bookings</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            Due: <span className="font-medium text-foreground">{formatINR(total)}</span>
          </span>
          <Button onClick={goPayAll} disabled={total <= 0}>
            Pay all
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {items.length === 0 && (
          <Card>
            <CardContent className="py-6 text-sm text-muted-foreground">
              No items yet. Add rides or hotels to see them here.
            </CardContent>
          </Card>
        )}
        {items.map((item) => (
          <Card
            key={item.id}
            className="transition-all duration-300 data-[paid=true]:opacity-60 hover:shadow-md"
            data-paid={item.paid}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">{item.title}</CardTitle>
              <div className="text-sm text-muted-foreground">{item.date}</div>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-4">
                  {item.image && (
                    <div className="relative h-16 w-24 flex-shrink-0 overflow-hidden rounded-md border">
                      <Image
                        src={item.image || "/placeholder.svg?height=64&width=96&query=hotel"}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    {item.subtitle && <p className="text-sm text-muted-foreground">{item.subtitle}</p>}
                    <p className="text-sm">Qty: {item.quantity || 1}</p>
                    <p className="text-sm">
                      Amount: <span className="font-medium">{formatINR(item.priceINR)}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" onClick={() => remove(item.id)}>
                    Remove
                  </Button>
                  <Button onClick={() => goPayOne(item.id)} disabled={!!item.paid}>
                    {item.paid ? "Paid" : "Pay"}
                  </Button>
                </div>
              </div>
              <Separator />
              {item.passengers && item.passengers.length > 0 && (
                <div className="text-xs text-muted-foreground">
                  Passengers: {item.passengers.map((p) => p.name).join(", ")}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
