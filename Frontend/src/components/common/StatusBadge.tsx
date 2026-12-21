import { Badge } from "@/components/ui/badge"
import { orderStatusLabels } from "@/data/orders"
import { tierLabels } from "@/data/customers"
import type { CustomerTier, OrderStatus } from "@/data/types"
import { cn } from "@/lib/utils"

const orderClasses: Record<OrderStatus, string> = {
  pendiente:
    "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:border-amber-400/25 dark:text-amber-300",
  preparando:
    "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/25 dark:text-sky-300",
  listo:
    "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300",
  entregado: "border-border bg-muted text-muted-foreground",
  cancelado:
    "border-destructive/25 bg-destructive/10 text-destructive dark:border-destructive/35",
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant="outline" className={cn("gap-1.5 font-medium", orderClasses[status])}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {orderStatusLabels[status]}
    </Badge>
  )
}

const tierClasses: Record<CustomerTier, string> = {
  bronce:
    "border-amber-700/25 bg-amber-700/10 text-amber-800 dark:border-amber-500/25 dark:text-amber-300",
  plata:
    "border-slate-400/40 bg-slate-400/15 text-slate-700 dark:border-slate-300/25 dark:text-slate-200",
  oro: "border-yellow-500/35 bg-yellow-500/15 text-yellow-800 dark:border-yellow-400/30 dark:text-yellow-300",
}

export function TierBadge({ tier }: { tier: CustomerTier }) {
  return (
    <Badge variant="outline" className={cn("font-medium", tierClasses[tier])}>
      {tierLabels[tier]}
    </Badge>
  )
}
