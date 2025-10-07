"use client"

import { useMemo, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useBookings } from "@/hooks/use-bookings"
import { useRequireAuth } from "@/hooks/use-auth"
import { Separator } from "@/components/ui/separator"
import { formatINR } from "@/lib/utils"
import { validateCardNumberLuhn, validateExpiry, validateCvv, validateUpiId } from "@/lib/validation"

function isValidUpi(upi: string) {
  // simple and common UPI pattern: name@bank (alnum . _ - allowed)
  return /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(upi.trim())
}

export default function PaymentPage() {
  useRequireAuth()
  const sp = useSearchParams()
  const router = useRouter()
  const { items, markPaidMany, payAll } = useBookings()

  const amountParam = sp.get("amount")
  const directItem = sp.get("item") || "Hotel Booking"

  const idsParam = sp.get("ids") || ""
  const selectedIds = useMemo(() => {
    if (!idsParam) return []
    return idsParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  }, [idsParam])

  const selectedItems = selectedIds.length
    ? items.filter((i) => selectedIds.includes(i.id))
    : items.filter((i) => !i.paid)

  const total = amountParam ? Number(amountParam) : selectedItems.reduce((sum, i) => sum + i.priceINR, 0)

  const [loading, setLoading] = useState(false)
  const [upi, setUpi] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<boolean>(false)
  const [method, setMethod] = useState<"upi" | "card">("upi")
  const [cardName, setCardName] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expiry, setExpiry] = useState("") // MM/YY
  const [cvv, setCvv] = useState("")

  async function payNow() {
    if (loading) return
    setError(null)

    if (method === "upi") {
      if (!validateUpiId(upi)) {
        setError("Please enter a valid UPI ID (e.g., name@bank).")
        return
      }
    } else {
      const clean = cardNumber.replace(/\s+/g, "")
      if (!cardName.trim()) {
        setError("Cardholder name is required.")
        return
      }
      if (!validateCardNumberLuhn(clean)) {
        setError("Invalid card number.")
        return
      }
      if (!validateExpiry(expiry)) {
        setError("Expiry must be MM/YY and in the future.")
        return
      }
      if (!validateCvv(cvv)) {
        setError("Invalid CVV.")
        return
      }
    }

    setLoading(true)
    setTimeout(() => {
      if (!amountParam) {
        if (selectedIds.length) markPaidMany(selectedIds)
        else payAll()
      }
      setLoading(false)
      setSuccess(true)
      setTimeout(() => router.push("/tickets"), 1200)
    }, 900)
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
      <section className="space-y-1">
        <h1 className="text-2xl font-semibold">Payment</h1>
        <p className="text-muted-foreground">
          {amountParam ? (
            <>
              1 item • Total <span className="font-medium">{formatINR(total)}</span>
            </>
          ) : (
            <>
              {selectedItems.length} item{selectedItems.length !== 1 ? "s" : ""} • Total{" "}
              <span className="font-medium">{formatINR(total)}</span>
            </>
          )}
        </p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label id="method-label">Payment Method</Label>
            <div className="flex gap-3" role="radiogroup" aria-labelledby="method-label">
              <button
                type="button"
                className={`px-3 py-2 rounded border ${method === "upi" ? "border-primary" : "border-input"}`}
                aria-checked={method === "upi"}
                role="radio"
                onClick={() => setMethod("upi")}
              >
                UPI
              </button>
              <button
                type="button"
                className={`px-3 py-2 rounded border ${method === "card" ? "border-primary" : "border-input"}`}
                aria-checked={method === "card"}
                role="radio"
                onClick={() => setMethod("card")}
              >
                Credit/Debit Card
              </button>
            </div>
          </div>

          {method === "upi" ? (
            <div className="space-y-2">
              <Label htmlFor="upi">UPI ID</Label>
              <Input
                id="upi"
                placeholder="name@bank"
                value={upi}
                onChange={(e) => setUpi(e.target.value)}
                aria-invalid={!!error}
              />
            </div>
          ) : (
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="card-name">Cardholder Name</Label>
                <Input
                  id="card-name"
                  placeholder="As printed on card"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="card-number">Card Number</Label>
                <Input
                  id="card-number"
                  inputMode="numeric"
                  placeholder="4111 1111 1111 1111"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                  <Input id="expiry" placeholder="MM/YY" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    inputMode="numeric"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {amountParam ? (
            <div className="space-y-2">
              <p className="text-sm font-medium">Item</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-center justify-between">
                  <span className="truncate">{directItem}</span>
                  <span className="font-medium text-foreground">{formatINR(total)}</span>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <Separator />
              <div className="space-y-2">
                <p className="text-sm font-medium">Items</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {selectedItems.map((i) => (
                    <li key={i.id} className="flex items-center justify-between">
                      <span className="truncate">{i.title}</span>
                      <span className="font-medium text-foreground">{formatINR(i.priceINR)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}
          {success && <p className="text-sm text-green-600">Payment successful! Redirecting…</p>}

          <div className="mt-2">
            <Button
              onClick={payNow}
              disabled={loading || total <= 0}
              className="w-full shadow-[0_4px_0_theme(colors.border)] hover:translate-y-[1px] active:translate-y-[2px]"
            >
              {loading ? "Processing…" : "Pay Now"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
