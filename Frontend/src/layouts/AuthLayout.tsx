import { Outlet } from "react-router"
import { Quote } from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { ImageSlot } from "@/components/media/ImageSlot"
import { imageSlots } from "@/data/images"

const highlights = [
  { value: "1.246", label: "Pedidos al mes" },
  { value: "32,8M", label: "Ingresos mensuales" },
  { value: "4,9/5", label: "Satisfacción" },
]

export function AuthLayout() {
  const panel = imageSlots.authPanel

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary text-primary-foreground lg:flex">
        <ImageSlot
          src={panel.src}
          alt={panel.alt}
          label={panel.label}
          className="absolute inset-0 size-full bg-primary"
          imgClassName="scale-105 object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/60 to-primary/95"
          aria-hidden="true"
        />
        <div
          className="bg-grain absolute inset-0 opacity-[0.08] mix-blend-overlay"
          aria-hidden="true"
        />

        <div className="relative z-10 p-10 xl:p-12">
          <Logo inverted showTagline />
        </div>

        <div className="relative z-10 max-w-lg space-y-5 p-10 xl:p-12">
          <Quote className="size-6 opacity-60" aria-hidden="true" />
          <p className="font-heading text-3xl leading-tight font-medium text-balance xl:text-[2.1rem]">
            Cada taza cuenta una historia. Tú te encargas del café; nosotros de que el
            negocio fluya.
          </p>
          <p className="text-sm text-primary-foreground/70">
            Sistema de gestión para cafeterías de especialidad.
          </p>
        </div>

        <dl className="relative z-10 hidden grid-cols-3 gap-6 border-t border-primary-foreground/15 p-10 xl:grid xl:p-12">
          {highlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <dd className="font-heading text-2xl font-semibold tabular-nums">
                {item.value}
              </dd>
              <dt className="text-xs text-primary-foreground/65">{item.label}</dt>
            </div>
          ))}
        </dl>
      </aside>

      <main className="flex min-h-svh flex-col px-5 py-7 sm:px-10">
        <div className="lg:hidden">
          <Logo showTagline />
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          © 2026 Cafe Andino · Todos los derechos reservados
        </p>
      </main>
    </div>
  )
}
