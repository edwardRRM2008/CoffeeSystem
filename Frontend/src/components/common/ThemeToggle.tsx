import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useTheme } from "@/lib/theme"

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const nextLabel = resolvedTheme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={nextLabel}
            onClick={toggleTheme}
          />
        }
      >
        {resolvedTheme === "dark" ? <Sun /> : <Moon />}
      </TooltipTrigger>
      <TooltipContent>{nextLabel}</TooltipContent>
    </Tooltip>
  )
}
