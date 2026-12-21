import { useMemo, useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  ReceiptText,
  Search,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { OrderStatusBadge } from "@/components/common/StatusBadge"
import { PageHeader } from "@/components/common/PageHeader"
import {
  channelLabels,
  orderStatusLabels,
  orderStatusOrder,
  paymentLabels,
} from "@/data/orders"
import type { Order, OrderStatus } from "@/data/types"
import { useOrders } from "@/hooks/use-cafe-data"
import {
  formatCurrency,
  formatDate,
  formatRelative,
  formatTime,
  initials,
} from "@/lib/format"

type StatusFilter = "todos" | OrderStatus

const PAGE_SIZE = 8

const statusTabs: Array<{ value: StatusFilter; label: string }> = [
  { value: "todos", label: "Todos" },
  ...orderStatusOrder.map((status) => ({
    value: status,
    label: orderStatusLabels[status],
  })),
]

export function Orders() {
  const ordersQuery = useOrders()
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("todos")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(0)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const orders = useMemo(() => ordersQuery.data ?? [], [ordersQuery.data])

  const counts = useMemo(() => {
    const result: Record<StatusFilter, number> = {
      todos: orders.length,
      pendiente: 0,
      preparando: 0,
      listo: 0,
      entregado: 0,
      cancelado: 0,
    }
    for (const order of orders) {
      result[order.status] += 1
    }
    return result
  }, [orders])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return orders.filter((order) => {
      const matchesStatus = statusFilter === "todos" || order.status === statusFilter
      const matchesSearch =
        !term ||
        order.id.toLowerCase().includes(term) ||
        order.customer.toLowerCase().includes(term) ||
        order.customerEmail.toLowerCase().includes(term)
      return matchesStatus && matchesSearch
    })
  }, [orders, statusFilter, search])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages - 1)
  const pagedOrders = filtered.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE
  )
  const rangeStart = filtered.length === 0 ? 0 : currentPage * PAGE_SIZE + 1
  const rangeEnd = Math.min(filtered.length, (currentPage + 1) * PAGE_SIZE)

  const handleStatusChange = (value: string) => {
    setStatusFilter(value as StatusFilter)
    setPage(0)
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(0)
  }

  const clearFilters = () => {
    setStatusFilter("todos")
    setSearch("")
    setPage(0)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operación"
        title="Pedidos"
        description="Sigue el ritmo de la barra: prepara, entrega y controla cada pedido."
        actions={
          <Badge variant="secondary" className="h-8 px-3 text-xs">
            {counts.pendiente + counts.preparando} pedidos activos
          </Badge>
        }
      />

      <Card className="animate-rise">
        <CardHeader className="gap-4">
          <div className="space-y-1">
            <CardTitle className="font-heading text-lg">Bandeja de pedidos</CardTitle>
            <CardDescription>
              Filtra por estado o busca por número de pedido y cliente.
            </CardDescription>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="-mx-1 max-w-full overflow-x-auto px-1 pb-1">
              <Tabs value={statusFilter} onValueChange={handleStatusChange}>
                <TabsList variant="line">
                  {statusTabs.map((tab) => (
                    <TabsTrigger key={tab.value} value={tab.value}>
                      {tab.label}
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {counts[tab.value]}
                      </span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={search}
                onChange={(event) => handleSearchChange(event.target.value)}
                placeholder="Buscar pedido o cliente…"
                aria-label="Buscar pedidos"
                className="h-9 pl-8"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-0">
          {ordersQuery.isPending ? (
            <div className="space-y-3 px-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="size-8 rounded-full" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-5 w-20 rounded-full" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="px-4">
              <Empty className="border border-dashed bg-muted/20 py-12">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <ReceiptText />
                  </EmptyMedia>
                  <EmptyTitle>No hay pedidos con esos filtros</EmptyTitle>
                  <EmptyDescription>
                    Prueba con otro estado o limpia la búsqueda para ver todos los
                    pedidos.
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
                  <TableHead className="pl-4">Pedido</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead className="hidden xl:table-cell">Artículos</TableHead>
                  <TableHead className="hidden lg:table-cell">Pago</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="hidden text-right sm:table-cell">Hora</TableHead>
                  <TableHead className="w-10 pr-4">
                    <span className="sr-only">Acciones</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagedOrders.map((order) => {
                  const itemCount = order.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )
                  return (
                    <TableRow key={order.id}>
                      <TableCell className="pl-4">
                        <p className="font-medium whitespace-nowrap">#{order.id}</p>
                        <p className="text-xs text-muted-foreground">
                          {channelLabels[order.channel]}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar size="sm">
                            <AvatarFallback>{initials(order.customer)}</AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="max-w-36 truncate text-sm">{order.customer}</p>
                            <p className="max-w-40 truncate text-xs text-muted-foreground">
                              {order.customerEmail}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden xl:table-cell">
                        <p className="text-sm">{itemCount} ítems</p>
                        <p className="max-w-48 truncate text-xs text-muted-foreground">
                          {order.items.map((item) => item.name).join(", ")}
                        </p>
                      </TableCell>
                      <TableCell className="hidden text-sm lg:table-cell">
                        {paymentLabels[order.paymentMethod]}
                      </TableCell>
                      <TableCell>
                        <OrderStatusBadge status={order.status} />
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums whitespace-nowrap">
                        {formatCurrency(order.total)}
                      </TableCell>
                      <TableCell className="hidden text-right text-xs whitespace-nowrap text-muted-foreground sm:table-cell">
                        <p>{formatRelative(order.createdAt)}</p>
                        <p className="tabular-nums">{formatTime(order.createdAt)}</p>
                      </TableCell>
                      <TableCell className="pr-4 text-right">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label={`Ver detalle del pedido ${order.id}`}
                          onClick={() => setSelectedOrder(order)}
                        >
                          <ChevronRight />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {!ordersQuery.isPending && filtered.length > 0 && (
        <div className="flex flex-col items-center justify-between gap-3 text-sm text-muted-foreground sm:flex-row">
          <p>
            Mostrando{" "}
            <span className="font-medium text-foreground tabular-nums">
              {rangeStart}–{rangeEnd}
            </span>{" "}
            de <span className="font-medium text-foreground tabular-nums">{filtered.length}</span>{" "}
            pedidos
          </p>
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Página anterior"
              disabled={currentPage === 0}
              onClick={() => setPage(Math.max(0, currentPage - 1))}
            >
              <ChevronLeft />
            </Button>
            <span className="px-2 text-xs tabular-nums">
              Página {currentPage + 1} de {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon-sm"
              aria-label="Página siguiente"
              disabled={currentPage >= totalPages - 1}
              onClick={() => setPage(Math.min(totalPages - 1, currentPage + 1))}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      )}

      <Dialog
        open={Boolean(selectedOrder)}
        onOpenChange={(open) => {
          if (!open) setSelectedOrder(null)
        }}
      >
        <DialogContent className="sm:max-w-md">
          {selectedOrder && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between gap-3 pr-6">
                  <DialogTitle className="font-heading text-lg">
                    Pedido #{selectedOrder.id}
                  </DialogTitle>
                  <OrderStatusBadge status={selectedOrder.status} />
                </div>
                <DialogDescription>
                  {formatDate(selectedOrder.createdAt)} ·{" "}
                  {formatTime(selectedOrder.createdAt)} ·{" "}
                  {channelLabels[selectedOrder.channel]}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="flex items-center gap-2.5 rounded-lg border border-border/70 bg-muted/30 p-3">
                  <Avatar size="sm">
                    <AvatarFallback>{initials(selectedOrder.customer)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {selectedOrder.customer}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {selectedOrder.customerEmail}
                    </p>
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    {paymentLabels[selectedOrder.paymentMethod]}
                  </Badge>
                </div>

                <div className="space-y-3">
                  {selectedOrder.items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {item.quantity} × {formatCurrency(item.unitPrice)}
                        </p>
                      </div>
                      <p className="shrink-0 font-medium tabular-nums">
                        {formatCurrency(item.quantity * item.unitPrice)}
                      </p>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="font-heading text-xl font-semibold tabular-nums">
                    {formatCurrency(selectedOrder.total)}
                  </span>
                </div>
              </div>

              <DialogFooter>
                <Button type="button" onClick={() => setSelectedOrder(null)}>
                  Cerrar
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
