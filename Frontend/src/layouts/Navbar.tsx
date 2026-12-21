import { useState, type FormEvent } from "react"
import { useLocation, useNavigate } from "react-router"
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  UserRound,
} from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/common/ThemeToggle"
import { Sidebar } from "@/layouts/Sidebar"
import { imageSlots } from "@/data/images"
import { notifications } from "@/data/metrics"
import { useAuth } from "@/lib/auth"
import { formatRelative, initials } from "@/lib/format"
import { cn } from "@/lib/utils"

const routeTitles: Record<string, string> = {
  "/dashboard": "Resumen general",
  "/orders": "Pedidos",
  "/products": "Productos",
  "/customers": "Clientes",
  "/gallery": "Galería",
  "/settings": "Ajustes",
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState("")
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const pageTitle = routeTitles[pathname] ?? "Panel"
  const unreadCount = notifications.filter((item) => item.unread).length

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    navigate(`/products?q=${encodeURIComponent(trimmed)}`)
    setMobileOpen(false)
  }

  const handleLogout = () => {
    logout()
    toast.success("Sesión cerrada", { description: "¡Hasta pronto! Tu café te espera." })
    navigate("/login", { replace: true })
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border/70 bg-background/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Abrir navegación"
          onClick={() => setMobileOpen(true)}
        >
          <Menu />
        </Button>

        <div className="min-w-0">
          <p className="truncate font-heading text-base font-semibold sm:text-lg">
            {pageTitle}
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative ml-auto hidden w-full max-w-xs md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar productos…"
            aria-label="Buscar productos"
            className="h-9 bg-background/60 pl-8"
          />
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  aria-label={`Notificaciones (${unreadCount} sin leer)`}
                />
              }
            >
              <Bell />
              {unreadCount > 0 && (
                <span
                  className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-background"
                  aria-hidden="true"
                />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0">
              <div className="flex items-center justify-between px-3 py-2.5">
                <p className="text-sm font-medium">Notificaciones</p>
                <Badge variant="secondary">{unreadCount} nuevas</Badge>
              </div>
              <DropdownMenuSeparator className="mx-0 my-0" />
              <div className="max-h-80 overflow-y-auto p-1">
                {notifications.map((item) => (
                  <DropdownMenuItem
                    key={item.id}
                    className="flex items-start gap-2.5 py-2"
                  >
                    <span
                      className={cn(
                        "mt-1.5 size-1.5 shrink-0 rounded-full",
                        item.unread ? "bg-primary" : "bg-border"
                      )}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 space-y-0.5 whitespace-normal">
                      <p className="text-sm leading-snug font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                      <p className="text-[11px] text-muted-foreground/80">
                        {formatRelative(item.createdAt)}
                      </p>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className="h-10 gap-2 rounded-full pr-2.5 pl-1.5"
                  aria-label="Abrir menú de usuario"
                />
              }
            >
              <Avatar size="sm">
                <AvatarImage
                  src={imageSlots.profileAvatar.src}
                  alt={user?.name ?? "Usuario"}
                />
                <AvatarFallback>{initials(user?.name ?? "Cafe Andino")}</AvatarFallback>
              </Avatar>
              <span className="hidden text-left leading-tight sm:block">
                <span className="block max-w-32 truncate text-sm font-medium">
                  {user?.name ?? "Invitado"}
                </span>
                <span className="block text-[11px] text-muted-foreground">
                  {user?.role ?? "Sin sesión"}
                </span>
              </span>
              <ChevronDown className="hidden size-3.5 text-muted-foreground sm:block" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="px-2 py-1.5">
                  <span className="block text-sm font-medium text-foreground">
                    {user?.name}
                  </span>
                  <span className="block truncate text-xs font-normal text-muted-foreground">
                    {user?.email}
                  </span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/settings")}>
                <UserRound />
                Mi perfil
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/settings")}>
                <Settings />
                Ajustes
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                <LogOut />
                Cerrar sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 gap-0 p-0">
          <SheetTitle className="sr-only">Navegación</SheetTitle>
          <Sidebar onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  )
}
