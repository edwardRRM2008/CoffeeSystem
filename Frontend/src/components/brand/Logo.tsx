import { Coffee } from "lucide-react"
import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

export function Logo({ className, showTagline = false, inverted = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl shadow-sm ring-1",
          inverted
            ? "bg-primary-foreground/15 text-primary-foreground ring-primary-foreground/25"
            : "bg-primary text-primary-foreground ring-primary/20"
        )}
      >
        <Coffee className="size-4.5" strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[1.15rem] font-semibold tracking-tight",
            inverted ? "text-primary-foreground" : "text-foreground"
          )}
        >
          Cafe Andino
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1 text-[10px] font-medium tracking-[0.18em] uppercase",
              inverted ? "text-primary-foreground/65" : "text-muted-foreground"
            )}
          >
            Café de especialidad
          </span>
        )}
      </span>
    </div>
  )
}
