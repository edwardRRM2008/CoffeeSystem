import { useId } from "react"
import { monthlyRevenue } from "@/data/metrics"
import { formatCompactCurrency, formatCurrency } from "@/lib/format"
import { smoothPath, type ChartPoint } from "@/lib/chart"

const WIDTH = 720
const HEIGHT = 250
const PAD = { top: 18, right: 14, bottom: 30, left: 50 }
const TICKS = [0, 0.25, 0.5, 0.75, 1]

export function RevenueChart() {
  const rawId = useId()
  const gradientId = `revenue-fill-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`

  const maxValue = Math.max(...monthlyRevenue.map((entry) => entry.revenue))
  const niceMax = Math.ceil(maxValue / 5_000_000) * 5_000_000
  const innerWidth = WIDTH - PAD.left - PAD.right
  const innerHeight = HEIGHT - PAD.top - PAD.bottom
  const baseline = PAD.top + innerHeight

  const points: ChartPoint[] = monthlyRevenue.map((entry, index) => [
    PAD.left + (index / (monthlyRevenue.length - 1)) * innerWidth,
    PAD.top + innerHeight - (entry.revenue / niceMax) * innerHeight,
  ])

  const line = smoothPath(points)
  const area = `${line} L ${points[points.length - 1][0]} ${baseline} L ${points[0][0]} ${baseline} Z`
  const lastPoint = points[points.length - 1]

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Ingresos mensuales de Cafe Andino durante 2026"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {TICKS.map((tick) => {
          const y = PAD.top + innerHeight - tick * innerHeight
          return (
            <g key={tick}>
              <line
                x1={PAD.left}
                y1={y}
                x2={WIDTH - PAD.right}
                y2={y}
                stroke="var(--border)"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? undefined : "4 6"}
              />
              <text
                x={PAD.left - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="var(--muted-foreground)"
              >
                {formatCompactCurrency(niceMax * tick)}
              </text>
            </g>
          )
        })}

        {monthlyRevenue.map((entry, index) => (
          <text
            key={entry.month}
            x={points[index][0]}
            y={HEIGHT - 8}
            textAnchor="middle"
            fontSize="11"
            fill="var(--muted-foreground)"
          >
            {entry.month}
          </text>
        ))}

        <circle cx={lastPoint[0]} cy={lastPoint[1]} r="10" fill="var(--chart-1)" opacity="0.15" />
        <path d={area} fill={`url(#${gradientId})`} />
        <path
          d={line}
          fill="none"
          stroke="var(--chart-1)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {points.map(([x, y], index) => (
          <g key={monthlyRevenue[index].month}>
            <circle cx={x} cy={y} r="11" fill="transparent" />
            <circle
              cx={x}
              cy={y}
              r={index === points.length - 1 ? 4.5 : 3}
              fill="var(--card)"
              stroke="var(--chart-1)"
              strokeWidth="2"
            />
            <title>
              {`${monthlyRevenue[index].month}: ${formatCurrency(monthlyRevenue[index].revenue)} · ${monthlyRevenue[index].orders.toLocaleString("es-CO")} pedidos`}
            </title>
          </g>
        ))}
      </svg>
    </div>
  )
}
