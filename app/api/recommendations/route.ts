import { NextResponse } from "next/server"
import { generateText } from "ai"

function buildFallbackItinerary(budget: string, style: string, notes?: string, seed?: number) {
  // simple LCG if seed provided; otherwise Math.random
  const rand = (() => {
    if (typeof seed !== "number") {
      return Math.random
    }
    let s = Math.floor(seed % 2147483647)
    if (s <= 0) s += 2147483646
    return () => (s = (s * 48271) % 2147483647) / 2147483647
  })()

  const b = String(budget || "").toLowerCase()
  const s = String(style || "").toLowerCase()

  const budgetBand =
    b.includes("low") || b.includes("budget") ? "low" : b.includes("high") || b.includes("luxury") ? "high" : "mid"

  const baseCost = (low: number, mid: number, high: number) =>
    budgetBand === "low" ? low : budgetBand === "high" ? high : mid

  const citySets: Record<string, string[]> = {
    adventure: ["Rishikesh", "Manali", "Leh", "Bir", "Spiti"],
    culture: ["Delhi", "Jaipur", "Varanasi", "Agra", "Udaipur"],
    relaxed: ["Goa", "Pondicherry", "Alleppey", "Gokarna", "Mahabaleshwar"],
    foodie: ["Mumbai", "Delhi", "Hyderabad", "Amritsar", "Indore"],
    nature: ["Munnar", "Coorg", "Shillong", "Ooty", "Gangtok"],
    family: ["Jaipur", "Udaipur", "Agra", "Mysuru", "Pune"],
  }

  const key = s.includes("adventur")
    ? "adventure"
    : s.includes("relax") || s.includes("leisure")
      ? "relaxed"
      : s.includes("food") || s.includes("cuisine")
        ? "foodie"
        : s.includes("nature")
          ? "nature"
          : s.includes("family")
            ? "family"
            : "culture"

  // pick 3 unique cities with shuffle
  const pool = [...(citySets[key] || citySets.culture)]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const [c1, c2, c3] = pool.slice(0, 3)

  // costs with ±15% variance based on seed
  const variance = () => 1 + (rand() * 0.3 - 0.15)
  const d1 = Math.round(baseCost(1800, 4000, 9000) * variance())
  const d2 = Math.round(baseCost(2200, 5000, 11000) * variance())
  const d3 = Math.round(baseCost(2000, 4500, 10000) * variance())

  const tipByStyle: Record<string, string[]> = {
    adventure: ["short trek", "river rafting", "paragliding"],
    culture: ["heritage walk", "local bazaar", "museum stop"],
    relaxed: ["beach sunset", "spa hour", "leisure brunch"],
    foodie: ["street food trail", "regional thali", "market tasting"],
    nature: ["sunrise point", "tea estate walk", "lake side stroll"],
    family: ["park picnic", "toy train", "evening light show"],
  }
  const tips = tipByStyle[key] || tipByStyle.culture
  const t1 = tips[Math.floor(rand() * tips.length)]
  const t2 = tips[Math.floor(rand() * tips.length)]

  const note = notes ? `Note: ${notes}.` : ""

  const text = [
    `Day 1: ${c1} — highlights + ${t1}. ~INR ${d1}`,
    `Day 2: ${c2} — must‑see sights + ${t2}. ~INR ${d2}`,
    `Day 3: ${c3} — half‑day tour + relaxed evening. ~INR ${d3}`,
    note,
  ]
    .filter(Boolean)
    .join("\n• ")

  return `• ${text}`
}

export async function POST(req: Request) {
  const { budget, style, notes, salt } = await req.json()

  const prompt = `
You are TripGo's travel planner AI. Suggest a concise 3–5 item itinerary in India.
- Budget: ${budget}
- Style: ${style}
- Extra notes: ${notes || "none"}
Format with day-by-day bullets and include approximate INR costs. Keep under 120 words.
  `.trim()

  const shouldUseAI = process.env.ENABLE_AI === "true"
  if (!shouldUseAI) {
    console.log("[v0] ENABLE_AI not set, using local fallback in /api/recommendations")
    return NextResponse.json({ text: buildFallbackItinerary(budget, style, notes, Number(salt)) })
  }

  try {
    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      prompt,
    })
    return NextResponse.json({ text })
  } catch (error: any) {
    console.log("[v0] AI request failed in /api/recommendations:", {
      message: error?.message || String(error),
    })
    return NextResponse.json({ text: buildFallbackItinerary(budget, style, notes, Number(salt)) })
  }
}
