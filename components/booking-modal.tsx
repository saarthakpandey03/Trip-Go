"use client"

import type React from "react"
import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

type Passenger = {
  name: string
  age: number
  idNumber: string
  documentNumber: string
}

export function BookingModal({
  trigger,
  onConfirm,
  defaultSeats = 1,
}: {
  trigger: React.ReactNode
  onConfirm: (payload: { passengers: Passenger[]; seats: number }) => void
  defaultSeats?: number
}) {
  const [open, setOpen] = useState(false)
  const [seats, setSeats] = useState(defaultSeats)
  const [passengers, setPassengers] = useState<Passenger[]>(
    Array.from({ length: seats }).map(() => ({ name: "", age: 18, idNumber: "", documentNumber: "" })),
  )

  const onSeatsChange = (val: number) => {
    setSeats(val)
    setPassengers((prev) => {
      const next = [...prev]
      if (val > prev.length) {
        for (let i = prev.length; i < val; i++) next.push({ name: "", age: 18, idNumber: "", documentNumber: "" })
      } else {
        next.length = val
      }
      return next
    })
  }

  const confirm = () => {
    const valid = passengers.every((p) => p.name.trim().length > 0 && p.age > 0 && p.idNumber.trim().length > 3)
    if (!valid) return
    onConfirm({ passengers, seats })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Passenger details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label htmlFor="seats">Number of seats</Label>
            <Input
              id="seats"
              type="number"
              min={1}
              max={6}
              value={seats}
              onChange={(e) => onSeatsChange(Math.max(1, Math.min(6, Number(e.target.value) || 1)))}
            />
          </div>
          <div className="space-y-6">
            {passengers.map((p, idx) => (
              <div key={idx} className="rounded-md border p-3">
                <p className="text-sm font-medium mb-2">Passenger {idx + 1}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor={`name-${idx}`}>Name</Label>
                    <Input
                      id={`name-${idx}`}
                      value={p.name}
                      placeholder="e.g., Rajesh Kumar"
                      onChange={(e) => {
                        const next = [...passengers]
                        next[idx].name = e.target.value
                        setPassengers(next)
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`age-${idx}`}>Age</Label>
                    <Input
                      id={`age-${idx}`}
                      type="number"
                      min={1}
                      value={p.age}
                      onChange={(e) => {
                        const next = [...passengers]
                        next[idx].age = Math.max(1, Number(e.target.value) || 1)
                        setPassengers(next)
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`id-${idx}`}>ID Number</Label>
                    <Input
                      id={`id-${idx}`}
                      placeholder="Aadhaar / PAN / Voter ID"
                      value={p.idNumber}
                      onChange={(e) => {
                        const next = [...passengers]
                        next[idx].idNumber = e.target.value
                        setPassengers(next)
                      }}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`doc-${idx}`}>Document No. (mock)</Label>
                    <Input
                      id={`doc-${idx}`}
                      placeholder="Enter document number"
                      value={p.documentNumber}
                      onChange={(e) => {
                        const next = [...passengers]
                        next[idx].documentNumber = e.target.value
                        setPassengers(next)
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={confirm}>Add to bookings</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
