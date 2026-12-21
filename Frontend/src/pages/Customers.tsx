import { useMemo, useState } from "react"
import {
  Crown,
  Repeat,
  Search,
  SlidersHorizontal,
  Users,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/common/PageHeader"
import { TierBadge } from "@/components/common/StatusBadge"
import { tierLabels, tierOrder } from "@/data/customers"
import type { CustomerTier } from "@/data/types"
import { useCustomers } from "@/hooks/use-cafe-data"
import { formatCurrency, formatDate, formatNumber, formatRelative, initials } from "@/lib/format"

type TierFilter = "all" | CustomerTier

const tierOptions = [
  { value: "all", label: "Todos los niveles" },
  ...tierOrder.map((tier) => ({ value: tier, label: tierLabels[tier] })),
]

type SummaryCardProps = {
  label: string
  value: string
  hint: string
  icon: LucideIcon
}

function SummaryCard({ label, value, hint, icon: Icon }: SummaryCardProps) {
  return (
    <Card size="sm" className="animate-rise">
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <CardDescription className="text-xs font-medium tracking-wide uppercase">
            {label}
          </CardDescription>
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </span>
        </div>
        <CardTitle className="font-heading text-[1.6rem] font-semibold tabular-nums">
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </CardContent>
    </Card>
  )
}

export function Customers() {
  const customersQuery = useCustomers()
  const [search, setSearch] = useState("")
  const [tier, setTier] = useState<TierFilter>("all")

  const customers = useMemo(() => customersQuery.data ?? [], [customersQuery.data])

  const summary = useMemo(() => {
    const total = customers.length
    const gold = customers.filter((customer) => customer.tier === "oro").length
    const totalOrders = customers.reduce((sum, customer) => sum + customer.orders, 0)
    const totalSpent = customers.reduce((sum, customer) => sum + customer.totalSpent, 0)
    const averageTicket = totalOrders > 0 ? Math.round(totalSpent / totalOrders) : 0
    const repeat =
      total > 0
        ? Math.round(
            (customers.filter((customer) => customer.orders >= 10).length / total) * 100
          )
        : 0
    return { total, gold, averageTicket, repeat }
  }, [customers])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return customers
      .filter((customer) => {
        const matchesTier = tier === "all" || customer.tier === tier
        const matchesSearch =
          !term ||
          customer.name.toLowerCase().includes(term) ||
          customer.email.toLowerCase().includes(term) ||
          customer.phone.includes(term)
        return matchesTier && matchesSearch
      })
      .sort((a, b) => b.totalSpent - a.totalSpent)
  }, [customers, tier, search])

  const clearFilters = () => {
    setSearch("")
    setTier("all")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Comunidad"
        title="Clientes"
        description="Conoce a quienes hacen parte de Cafe Andino y premia su fidelidad."
      />

      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Indicadores de clientes"
      >
        <SummaryCard
          label="Total de clientes"
          value={formatNumber(summary.total)}
          hint="Con al menos una compra registrada"
          icon={Users}
        />
        <SummaryCard
          label="Clientes oro"
          value={formatNumber(summary.gold)}
          hint="Los más fieles de la casa"
          icon={Crown}
        />
        <SummaryCard
          label="Ticket promedio"
          value={formatCurrency(summary.averageTicket)}
          hint="Gasto medio por pedido"
          icon={Wallet}
        />
        <SummaryCard
          label="Recompra"
          value={`${summary.repeat}%`}
          hint="Clientes con 10 o más pedidos"
          icon={Repeat}
        />
      </section>

      <Card className="animate-rise delay-1">
        <CardHeader>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1">
              <CardTitle className="font-heading text-lg">Directorio de clientes</CardTitle>
              <CardDescription>
                Ordenados por gasto total. Busca por nombre, correo o teléfono.
              </CardDescription>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar cliente…"
                  aria-label="Buscar clientes"
                  className="h-9 pl-8"
                />
              </div>
              <Select
                value={tier}
                onValueChange={(value) => setTier((value as TierFilter | null) ?? "all")}
                items={tierOptions}
              >
                <SelectTrigger
                  className="h-9 w-full sm:w-48"
                  aria-label="Filtrar por nivel"
                >
                  <SlidersHorizontal className="size-3.5 text-muted-foreground" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tierOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-0">
          {customersQuery.isPending ? (
            <div className="space-y-3 px-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="size-8 rounded-full" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-4">
              <Empty className="border border-dashed bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <UsersRound />
                  </EmptyMedia>
                  <EmptyTitle>Sin clientes que coincidan</EmptyTitle>
                  <EmptyDescription>
                    Ajusta la búsqueda o cambia el nivel para ver más clientes.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Limpiar filtros
                  </Button>
                </EmptyContent>
              </Empty>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-4">Cliente</TableHead>
                  <TableHead className="hidden lg:table-cell">Teléfono</TableHead>
                  <TableHead className="text-right">Pedidos</TableHead>
                  <TableHead className="text-right">Gasto total</TableHead>
                  <TableHead>Nivel</TableHead>
                  <TableHead className="hidden sm:table-cell">Última visita</TableHead>
                  <TableHead className="hidden pr-4 text-right xl:table-cell">
                    Miembro desde
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell className="pl-4">
                      <div className="flex items-center gap-2.5">
                        <Avatar size="sm">
                          <AvatarFallback>{initials(customer.name)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="max-w-40 truncate text-sm font-medium">
                            {customer.name}
                          </p>
                          <p className="max-w-48 truncate text-xs text-muted-foreground">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-sm whitespace-nowrap text-muted-foreground lg:table-cell">
                      {customer.phone}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatNumber(customer.orders)}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums whitespace-nowrap">
                      {formatCurrency(customer.totalSpent)}
                    </TableCell>
                    <TableCell>
                      <TierBadge tier={customer.tier} />
                    </TableCell>
                    <TableCell className="hidden text-xs whitespace-nowrap text-muted-foreground sm:table-cell">
                      {formatRelative(customer.lastVisit)}
                    </TableCell>
                    <TableCell className="hidden pr-4 text-right text-xs whitespace-nowrap text-muted-foreground xl:table-cell">
                      {formatDate(customer.joinedAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
