"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Preset = {
  label: string
  budget: "budget" | "mid" | "luxury"
  style: "family" | "adventure" | "nature" | "culture"
}

const PRESETS: Preset[] = [
  { label: "Budget-friendly ideas", budget: "budget", style: "culture" },
  { label: "Family itinerary", budget: "mid", style: "family" },
  { label: "Adventure plan", budget: "mid", style: "adventure" },
]

export function AIQuickTips({ contextNotes }: { contextNotes?: string }) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [notes, setNotes] = useState(contextNotes || "")

  async function runPreset(p: Preset) {
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ budget: p.budget, style: p.style, notes }),
      })
      const data = await res.json()
      setResult(data.text)
    } catch (e) {
      setResult("Sorry, could not generate tips right now.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">AI quick tips</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {PRESETS.map((p) => (
            <Button key={p.label} variant="outline" disabled={loading} onClick={() => runPreset(p)}>
              {loading ? "Generating…" : p.label}
            </Button>
          ))}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="ai-notes">Notes (optional)</Label>
          <Textarea
            id="ai-notes"
            placeholder='e.g., "Traveling with elders" or "Avoid night travel"'
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
        {result && <div className="rounded-md border bg-card p-3 text-sm whitespace-pre-wrap">{result}</div>}
      </CardContent>
    </Card>
  )
}

export default AIQuickTips
