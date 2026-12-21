import { smoothPath, type ChartPoint } from "@/lib/chart"
import { cn } from "@/lib/utils"

type SparklineProps = {
  data: number[]
  className?: string
}

export function Sparkline({ data, className }: SparklineProps) {
  const width = 120
  const height = 36
  const padding = 4
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1

  const points: ChartPoint[] = data.map((value, index) => [
    padding + (index / (data.length - 1)) * (width - padding * 2),
    height - padding - ((value - min) / span) * (height - padding * 2),
  ])
  const last = points[points.length - 1]

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("h-8 w-24 shrink-0", className)}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={smoothPath(points)}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={last[0]} cy={last[1]} r="2.4" fill="currentColor" />
    </svg>
  )
}
