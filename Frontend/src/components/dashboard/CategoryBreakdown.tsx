import { categoryBreakdown } from "@/data/metrics"

const SIZE = 168
const STROKE = 16
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const segments = categoryBreakdown.map((entry, index) => ({
  ...entry,
  length: (entry.share / 100) * CIRCUMFERENCE,
  offset: categoryBreakdown
    .slice(0, index)
    .reduce((sum, previous) => sum + (previous.share / 100) * CIRCUMFERENCE, 0),
}))

export function CategoryBreakdown() {
  const topCategory = categoryBreakdown[0]

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row xl:flex-col 2xl:flex-row">
      <div className="relative size-40 shrink-0">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full -rotate-90" aria-hidden="true">
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke="var(--muted)"
            strokeWidth={STROKE}
          />
          {segments.map((segment) => (
            <circle
              key={segment.name}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke={segment.color}
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(segment.length - 6, 0)} ${CIRCUMFERENCE - segment.length + 6}`}
              strokeDashoffset={-segment.offset}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-heading text-2xl font-semibold tabular-nums">
            {topCategory.share}%
          </span>
          <span className="text-[11px] text-muted-foreground">Café caliente</span>
        </div>
      </div>

      <ul className="w-full flex-1 space-y-3">
        {categoryBreakdown.map((entry) => (
          <li key={entry.name} className="flex items-center gap-2.5 text-sm">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span className="flex-1 text-foreground/85">{entry.name}</span>
            <span className="font-medium tabular-nums">{entry.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
