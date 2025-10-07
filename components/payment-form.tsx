"use client"

import React from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { formatInr } from "@/lib/currency"
import { validateUpiId, validateCardNumberLuhn, validateExpiry, validateCvv } from "@/lib/validation"

export function PaymentForm() {
  const params = useSearchParams()
  const router = useRouter()
  const amountParam = params.get("amount")
  const amount = amountParam ? Number(amountParam) : undefined
  const [method, setMethod] = React.useState<"upi" | "card">("upi")
  const [status, setStatus] = React.useState<"idle" | "paying" | "success" | "error">("idle")
  const [error, setError] = React.useState<string | null>(null)
  const [showBack, setShowBack] = React.useState(false)

  // UPI
  const [upiId, setUpiId] = React.useState("")

  // Card
  const [cardName, setCardName] = React.useState("")
  const [cardNumber, setCardNumber] = React.useState("")
  const [expiry, setExpiry] = React.useState("") // MM/YY
  const [cvv, setCvv] = React.useState("")

  const onPay = async () => {
    setStatus("paying")
    setError(null)
    await new Promise((r) => setTimeout(r, 600))

    if (method === "upi") {
      if (!validateUpiId(upiId)) {
        setStatus("error")
        setError("Invalid UPI ID. Example: name@bank")
        return
      }
    } else {
      const clean = cardNumber.replace(/\s+/g, "")
      if (!cardName.trim()) {
        setStatus("error")
        setError("Cardholder name is required.")
        return
      }
      if (!validateCardNumberLuhn(clean)) {
        setStatus("error")
        setError("Invalid card number.")
        return
      }
      if (!validateExpiry(expiry)) {
        setStatus("error")
        setError("Expiry must be MM/YY and in the future.")
        return
      }
      if (!validateCvv(cvv)) {
        setStatus("error")
        setError("Invalid CVV.")
        return
      }
    }

    setStatus("success")
    // mock success; navigate after a short delay
    setTimeout(() => {
      router.push("/tickets")
    }, 900)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">Amount</div>
          <div className="font-semibold">{amount ? formatInr(amount) : "—"}</div>
        </div>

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
          <div className="grid gap-2">
            <Label htmlFor="upi">UPI ID</Label>
            <Input
              id="upi"
              placeholder="name@bank"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              aria-invalid={!!error}
            />
          </div>
        ) : (
          <div className="grid gap-4">
            {/* Card preview */}
            <div className="relative [perspective:1000px]">
              <div
                className={`relative h-40 w-full rounded-xl border bg-muted/40 shadow-md transition-transform [transform-style:preserve-3d] ${showBack ? "[transform:rotateY(180deg)]" : ""}`}
              >
                {/* front */}
                <div className="absolute inset-0 p-4 [backface-visibility:hidden]">
                  <div className="text-sm text-muted-foreground">TripGo</div>
                  <div className="mt-6 text-lg tracking-widest">{cardNumber || "•••• •••• •••• ••••"}</div>
                  <div className="mt-4 flex justify-between text-sm">
                    <div>{cardName || "CARDHOLDER"}</div>
                    <div>{expiry || "MM/YY"}</div>
                  </div>
                </div>
                {/* back */}
                <div className="absolute inset-0 rotate-y-180 p-4 [backface-visibility:hidden]">
                  <div className="h-8 w-full rounded bg-foreground/70" />
                  <div className="mt-6 ml-auto w-28 rounded bg-background/80 p-2 text-right font-mono tracking-[0.2em]">
                    {cvv || "•••"}
                  </div>
                </div>
              </div>
              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  className="text-xs underline underline-offset-4"
                  onClick={() => setShowBack((s) => !s)}
                >
                  Flip card
                </button>
              </div>
            </div>
            {/* Inputs */}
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
                  onFocus={() => setShowBack(true)}
                  onBlur={() => setShowBack(false)}
                />
              </div>
            </div>
          </div>
        )}

        {status === "error" && <p className="text-sm text-red-600">{error}</p>}
        {status === "success" && <p className="text-sm text-green-600">Payment successful! Redirecting…</p>}
      </CardContent>
      <CardFooter className="justify-end">
        <Button onClick={onPay} disabled={status === "paying"}>
          {status === "paying" ? "Processing…" : "Pay Now"}
        </Button>
      </CardFooter>
    </Card>
  )
}

export default PaymentForm
