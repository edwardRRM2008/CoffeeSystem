import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 Cafe Andino · Panel de gestión</p>
        <p className="flex items-center gap-1.5">
          <Leaf className="size-3.5 text-primary" />
          Café de especialidad, hecho en Colombia.
        </p>
      </div>
    </footer>
  )
}
