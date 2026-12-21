import { NavLink } from "react-router"
import {
  Images,
  LayoutDashboard,
  Package,
  ReceiptText,
  Settings,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react"
import { Logo } from "@/components/brand/Logo"
import { cn } from "@/lib/utils"
import { initialOrders } from "@/data/orders"

type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
  badge?: string
}

type NavGroup = {
  label: string
  items: NavItem[]
}

const activeOrders = initialOrders.filter((order) =>
  ["pendiente", "preparando", "listo"].includes(order.status)
).length

const groups: NavGroup[] = [
  {
    label: "Operación",
    items: [
      { to: "/dashboard", label: "Resumen", icon: LayoutDashboard, end: true },
      {
        to: "/orders",
        label: "Pedidos",
        icon: ReceiptText,
        badge: activeOrders > 0 ? String(activeOrders) : undefined,
      },
      { to: "/products", label: "Productos", icon: Package },
    ],
  },
  {
    label: "Gestión",
    items: [
      { to: "/customers", label: "Clientes", icon: Users },
      { to: "/gallery", label: "Galería", icon: Images },
    ],
  },
  {
    label: "Sistema",
    items: [{ to: "/settings", label: "Ajustes", icon: Settings }],
  },
]

type SidebarProps = {
  onNavigate?: () => void
  className?: string
}

export function Sidebar({ onNavigate, className }: SidebarProps) {
  return (
    <div className={cn("flex h-full flex-col gap-6 overflow-y-auto p-4", className)}>
      <div className="px-2 pt-1">
        <Logo showTagline />
      </div>

      <nav className="flex flex-1 flex-col gap-6" aria-label="Navegación principal">
        {groups.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-3 pb-1 text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        "group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-xs ring-1 ring-sidebar-border"
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span
                            className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                        )}
                        <item.icon
                          className={cn(
                            "size-4 shrink-0 transition-colors",
                            isActive
                              ? "text-primary"
                              : "text-muted-foreground group-hover:text-foreground"
                          )}
                        />
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-semibold text-primary tabular-nums">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-sidebar-border bg-card/70 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
            Plan Especialidad
          </p>
          <Sparkles className="size-3.5 text-primary" />
        </div>
        <p className="mt-2 font-heading text-sm font-medium">1.246 de 1.500 pedidos</p>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-[83%] rounded-full bg-primary" />
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Te faltan 254 pedidos para desbloquear el siguiente nivel.
        </p>
      </div>
    </div>
  )
}
