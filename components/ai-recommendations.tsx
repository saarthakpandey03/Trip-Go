"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function AIRecommendations() {
  const [budget, setBudget] = useState<"budget" | "mid" | "luxury">("budget")
  const [style, setStyle] = useState<"family" | "adventure" | "nature" | "culture">("nature")
  const [notes, setNotes] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)

  async function onGenerate() {
    setLoading(true)
    setResult(null)
    const res = await fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ budget, style, notes, salt: Date.now() }),
    })
    const data = await res.json()
    setResult(data.text)
    setLoading(false)
  }

  return (
    <div className="grid gap-3 rounded-md border p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="grid gap-1.5">
          <Label>Budget</Label>
          <Select value={budget} onValueChange={(v: any) => setBudget(v)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="budget">Budget</SelectItem>
              <SelectItem value="mid">Mid-range</SelectItem>
              <SelectItem value="luxury">Luxury</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5">
          <Label>Style</Label>
          <Select value={style} onValueChange={(v: any) => setStyle(v)}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="family">Family</SelectItem>
              <SelectItem value="adventure">Adventure</SelectItem>
              <SelectItem value="nature">Nature</SelectItem>
              <SelectItem value="culture">Culture</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-1.5 sm:col-span-1">
          <Label className="sr-only">Generate</Label>
          <Button onClick={onGenerate} disabled={loading} className="w-full">
            {loading ? "Generating…" : "Suggest New Itinerary"}
          </Button>
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="notes">Notes (optional)</Label>
        <Textarea
          id="notes"
          placeholder='e.g., "Mountains + Budget → Himachal 4-day trip under ₹8k"'
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>
      {result && <div className="rounded-md border bg-card p-4 text-sm whitespace-pre-wrap">{result}</div>}
    </div>
  )
}

export default AIRecommendations
