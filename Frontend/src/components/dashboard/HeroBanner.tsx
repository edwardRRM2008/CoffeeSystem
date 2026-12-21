import { ArrowUpRight, Leaf, Sparkles } from "lucide-react"
import { useNavigate } from "react-router"
import { Button } from "@/components/ui/button"
import { ImageSlot } from "@/components/media/ImageSlot"
import { imageSlots } from "@/data/images"
import { formatCurrency, formatNumber } from "@/lib/format"

const heroStats = [
  { label: "Pedidos hoy", value: formatNumber(128) },
  { label: "Ticket promedio", value: formatCurrency(21_400) },
  { label: "Tazas servidas", value: formatNumber(342) },
]

export function HeroBanner() {
  const navigate = useNavigate()
  const hero = imageSlots.dashboardHero

  return (
    <section className="animate-rise relative overflow-hidden rounded-2xl bg-primary text-primary-foreground shadow-sm">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,color-mix(in_oklch,var(--chart-2)_55%,transparent),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" aria-hidden="true" />

      <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-stretch">
        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/12 px-3 py-1 text-[11px] font-medium tracking-wide uppercase ring-1 ring-primary-foreground/20">
              <Leaf className="size-3.5" />
              Cosecha de diciembre · Huila
            </span>
            <h2 className="font-heading text-2xl leading-tight font-semibold text-balance sm:text-[1.9rem]">
              Tu cafetería, en su mejor momento.
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-primary-foreground/80">
              El cierre del año trajo un 9,2% más de ingresos que en noviembre. Revisa tus
              productos estrella y prepara la barra para la temporada alta.
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <dt className="text-[11px] tracking-wide text-primary-foreground/65 uppercase">
                    {stat.label}
                  </dt>
                  <dd className="font-heading text-lg font-semibold tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Button
              variant="secondary"
              size="sm"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              onClick={() => navigate("/products")}
            >
              <Sparkles />
              Ver productos
              <ArrowUpRight />
            </Button>
          </div>
        </div>

        <ImageSlot
          src={hero.src}
          alt={hero.alt}
          label={hero.label}
          className="hidden min-h-56 rounded-xl ring-1 ring-primary-foreground/20 lg:block"
          imgClassName="transition-transform duration-700 hover:scale-[1.03]"
        />
      </div>
    </section>
  )
}
