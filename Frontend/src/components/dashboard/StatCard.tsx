import type { LucideIcon } from "lucide-react"
import { TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkline } from "@/components/dashboard/Sparkline"
import { cn } from "@/lib/utils"

type StatCardProps = {
  label: string
  value: string
  delta: number
  deltaLabel: string
  icon: LucideIcon
  trend: number[]
  delayClass?: string
}

export function StatCard({
  label,
  value,
  delta,
  deltaLabel,
  icon: Icon,
  trend,
  delayClass,
}: StatCardProps) {
  const isPositive = delta >= 0

  return (
    <Card size="sm" className={cn("animate-rise", delayClass)}>
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardDescription className="text-xs font-medium tracking-wide uppercase">
            {label}
          </CardDescription>
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </span>
        </div>
        <CardTitle className="font-heading text-[1.6rem] font-semibold tabular-nums">
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-end justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <Badge
            variant="secondary"
            className={cn(
              "gap-0.5 rounded-md px-1.5",
              isPositive
                ? "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"
                : "bg-destructive/10 text-destructive"
            )}
          >
            {isPositive ? (
              <TrendingUp className="size-3" />
            ) : (
              <TrendingDown className="size-3" />
            )}
            {isPositive ? "+" : ""}
            {delta}%
          </Badge>
          <span className="text-muted-foreground">{deltaLabel}</span>
        </div>
        <Sparkline data={trend} className="text-primary/80" />
      </CardContent>
    </Card>
  )
}
