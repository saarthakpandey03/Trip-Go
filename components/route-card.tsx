import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LucideIcon } from "lucide-react"

type Props = {
  title: string
  subtitle: string
  price: string
  duration: string
  recommended?: boolean
  Icon?: LucideIcon // optional travel mode icon
  meta?: Array<{ label: string; value: string }> // optional extra rows (e.g., stops, seats)
  ecoFriendly?: boolean
  co2Kg?: number
}

export function RouteCard({ title, subtitle, price, duration, recommended, Icon, meta, ecoFriendly, co2Kg }: Props) {
  return (
    <Card className="transition hover:shadow-md">
      <CardHeader className="flex-row items-center gap-3">
        <div className="relative h-12 w-12 overflow-hidden rounded-md">
          {Icon ? (
            <Icon className="h-6 w-6 text-primary" aria-hidden />
          ) : (
            <Image fill alt="Route preview" src="/modern-travel-route-icon.jpg" className="object-cover" sizes="48px" />
          )}
        </div>
        <div className="flex min-w-0 flex-col">
          <CardTitle className="truncate text-pretty">{title}</CardTitle>
          <p className="truncate text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {recommended && <Badge className="ml-auto">Best value</Badge>}
        {ecoFriendly && (
          <Badge className="ml-2" variant="secondary">
            Eco
          </Badge>
        )}
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{duration}</p>
          <p className="font-medium">{price}</p>
        </div>
        {meta && meta.length > 0 && (
          <div className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
            {meta.map((m, i) => (
              <p key={i}>
                <span className="font-medium">{m.label}:</span> {m.value}
              </p>
            ))}
            {typeof co2Kg === "number" && (
              <p className="col-span-2">
                <span className="font-medium">CO₂:</span> ~{co2Kg} kg
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
