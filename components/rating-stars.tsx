import { Star } from "lucide-react"

export function RatingStars({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  return (
    <div aria-label={`Rating ${rating} out of 5`} className="inline-flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < full ? "fill-amber-500" : half && i === full ? "fill-amber-500/60" : "fill-transparent"}`}
        />
      ))}
      <span className="ml-2 text-xs text-muted-foreground">{rating.toFixed(1)}</span>
    </div>
  )
}
