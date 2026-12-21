import { Link } from "react-router"
import { ArrowLeft, Coffee } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Logo } from "@/components/brand/Logo"
import { cn } from "@/lib/utils"

export function NotFound() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="px-6 py-6 sm:px-10">
        <Link to="/dashboard" aria-label="Ir al inicio">
          <Logo showTagline />
        </Link>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15">
          <Coffee className="size-6" />
        </span>
        <p className="mt-6 font-heading text-6xl font-semibold tracking-tight">404</p>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-balance">
          Esta taza se quedó vacía
        </h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          La página que buscas no existe o se movió de lugar. Vuelve al panel para
          seguir con tu jornada.
        </p>
        <Link
          to="/dashboard"
          className={cn(buttonVariants({ variant: "default" }), "mt-6 h-10 px-4")}
        >
          <ArrowLeft />
          Volver al panel
        </Link>
      </main>
    </div>
  )
}
