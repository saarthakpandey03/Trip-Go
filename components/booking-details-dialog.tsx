"use client"

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import React from "react"

export function BookingDetailsDialog({
  open,
  onOpenChange,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
  onConfirm: (details: { name: string; govId: string; guests: number }) => void
}) {
  const [name, setName] = React.useState("")
  const [govId, setGovId] = React.useState("")
  const [guests, setGuests] = React.useState(1)
  const [error, setError] = React.useState<string | null>(null)

  const submit = () => {
    setError(null)
    if (!name.trim()) return setError("Please enter your name.")
    if (!govId.trim()) return setError("Please enter a valid ID.")
    if (guests < 1) return setError("Guests must be at least 1.")
    onConfirm({ name: name.trim(), govId: govId.trim(), guests })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent aria-describedby="booking-details-helper">
        <DialogHeader>
          <DialogTitle>Guest details</DialogTitle>
        </DialogHeader>
        <div id="booking-details-helper" className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="guest-name">Full name</Label>
            <Input
              id="guest-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Arjun Mehta"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="gov-id">Government ID</Label>
            <Input
              id="gov-id"
              value={govId}
              onChange={(e) => setGovId(e.target.value)}
              placeholder="e.g., PAN / Aadhaar"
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
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={submit}>Continue to Payment</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
