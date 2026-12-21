import { Link, useNavigate } from "react-router"
import {
  ArrowUpRight,
  Banknote,
  Clock3,
  Package,
  Plus,
  ReceiptText,
  TrendingUp,
  Users,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { OrderStatusBadge } from "@/components/common/StatusBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { CategoryBreakdown } from "@/components/dashboard/CategoryBreakdown"
import { HeroBanner } from "@/components/dashboard/HeroBanner"
import { RevenueChart } from "@/components/dashboard/RevenueChart"
import { StatCard } from "@/components/dashboard/StatCard"
import { channelLabels } from "@/data/orders"
import { categoryLabels } from "@/data/products"
import { useOrders, useProducts } from "@/hooks/use-cafe-data"
import { useAuth } from "@/lib/auth"
import {
  formatCurrency,
  formatNumber,
  formatRelative,
  initials,
} from "@/lib/format"
import { cn } from "@/lib/utils"

function greetingForHour(hour: number) {
  if (hour < 12) return "Buenos días"
  if (hour < 19) return "Buenas tardes"
  return "Buenas noches"
}

const kpis = [
  {
    label: "Ingresos de hoy",
    value: formatCurrency(1_284_000),
    delta: 12.4,
    deltaLabel: "vs. ayer",
    icon: Banknote,
    trend: [820, 910, 870, 1020, 980, 1120, 1284],
  },
  {
    label: "Pedidos de hoy",
    value: formatNumber(128),
    delta: 8.1,
    deltaLabel: "vs. ayer",
    icon: ReceiptText,
    trend: [84, 92, 89, 104, 112, 118, 128],
  },
  {
    label: "Ticket promedio",
    value: formatCurrency(21_400),
    delta: 3.2,
    deltaLabel: "vs. semana pasada",
    icon: Clock3,
    trend: [19_800, 20_100, 20_400, 20_200, 20_900, 21_100, 21_400],
  },
  {
    label: "Clientes nuevos",
    value: formatNumber(14),
    delta: 5.2,
    deltaLabel: "este mes",
    icon: Users,
    trend: [8, 9, 11, 10, 12, 13, 14],
  },
]

const delayClasses = ["", "delay-1", "delay-2", "delay-3"]

export function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const ordersQuery = useOrders()
  const productsQuery = useProducts()

  const firstName = user?.name.split(" ")[0] ?? "equipo"
  const greeting = greetingForHour(new Date().getHours())

  const recentOrders = [...(ordersQuery.data ?? [])]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)

  const topProducts = [...(productsQuery.data ?? [])]
    .sort((a, b) => b.sales - a.sales)
    .slice(0, 5)
  const maxSales = topProducts[0]?.sales ?? 1

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Panel general"
        title={`${greeting}, ${firstName}`}
        description="Esto es lo que está pasando hoy en Cafe Andino."
        actions={
          <>
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              nativeButton={false}
              render={<Link to="/products" />}
            >
              <Package />
              Ver productos
            </Button>
            <Button className="w-full sm:w-auto" onClick={() => navigate("/orders")}>
              <Plus />
              Nuevo pedido
            </Button>
          </>
        }
      />

      <HeroBanner />

      <section
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Indicadores principales"
      >
        {kpis.map((kpi, index) => (
          <StatCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            delta={kpi.delta}
            deltaLabel={kpi.deltaLabel}
            icon={kpi.icon}
            trend={kpi.trend}
            delayClass={delayClasses[index]}
          />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="animate-rise delay-1 lg:col-span-2">
          <CardHeader>
            <div className="space-y-1">
              <CardTitle className="font-heading text-lg">Ingresos mensuales</CardTitle>
              <CardDescription>
                Evolución de ventas durante 2026 · pesos colombianos
              </CardDescription>
            </div>
            <CardAction>
              <Badge
                variant="secondary"
                className="bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"
              >
                <TrendingUp />
                +9,2% vs. nov
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <RevenueChart />
          </CardContent>
        </Card>

        <Card className="animate-rise delay-2">
          <CardHeader>
            <div className="space-y-1">
              <CardTitle className="font-heading text-lg">Ventas por categoría</CardTitle>
              <CardDescription>Participación en los ingresos de diciembre</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 items-center">
            <CategoryBreakdown />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <Card className="animate-rise delay-2 lg:col-span-3">
          <CardHeader>
            <div className="space-y-1">
              <CardTitle className="font-heading text-lg">Pedidos recientes</CardTitle>
              <CardDescription>Los últimos movimientos de la barra</CardDescription>
            </div>
            <CardAction>
              <Link
                to="/orders"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                Ver todos
                <ArrowUpRight />
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent className="px-0">
            {ordersQuery.isPending ? (
              <div className="space-y-3 px-4">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Skeleton className="size-8 rounded-full" />
                    <Skeleton className="h-4 flex-1" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                ))}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4">Pedido</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="pr-4 text-right">Hora</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="pl-4">
                        <p className="font-medium">#{order.id}</p>
                        <p className="text-xs text-muted-foreground">
                          {channelLabels[order.channel]}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar size="sm">
                            <AvatarFallback>{initials(order.customer)}</AvatarFallback>
                          </Avatar>
                          <span className="max-w-36 truncate text-sm">{order.customer}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <OrderStatusBadge status={order.status} />
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatCurrency(order.total)}
                      </TableCell>
                      <TableCell className="pr-4 text-right text-xs whitespace-nowrap text-muted-foreground">
                        {formatRelative(order.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card className="animate-rise delay-3 lg:col-span-2">
          <CardHeader>
            <div className="space-y-1">
              <CardTitle className="font-heading text-lg">Productos estrella</CardTitle>
              <CardDescription>Más vendidos este mes</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {productsQuery.isPending
              ? Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <Skeleton className="size-6 rounded-md" />
                      <Skeleton className="h-4 flex-1" />
                      <Skeleton className="h-4 w-16" />
                    </div>
                    <Skeleton className="h-1.5 w-full rounded-full" />
                  </div>
                ))
              : topProducts.map((product, index) => (
                  <div key={product.id} className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-[11px] font-semibold text-muted-foreground tabular-nums">
                        {index + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {categoryLabels[product.category]}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium tabular-nums">
                          {formatCurrency(product.price * product.sales)}
                        </p>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {formatNumber(product.sales)} vendidos
                        </p>
                      </div>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary/80 transition-[width] duration-500"
                        style={{ width: `${(product.sales / maxSales) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
