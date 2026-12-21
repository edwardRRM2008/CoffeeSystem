export interface MonthlyRevenue {
  month: string
  revenue: number
  orders: number
}

export const monthlyRevenue: MonthlyRevenue[] = [
  { month: "Ene", revenue: 16_400_000, orders: 612 },
  { month: "Feb", revenue: 17_100_000, orders: 648 },
  { month: "Mar", revenue: 18_800_000, orders: 705 },
  { month: "Abr", revenue: 19_500_000, orders: 742 },
  { month: "May", revenue: 21_200_000, orders: 806 },
  { month: "Jun", revenue: 22_800_000, orders: 864 },
  { month: "Jul", revenue: 24_100_000, orders: 902 },
  { month: "Ago", revenue: 25_600_000, orders: 958 },
  { month: "Sep", revenue: 26_900_000, orders: 1_012 },
  { month: "Oct", revenue: 28_400_000, orders: 1_074 },
  { month: "Nov", revenue: 30_200_000, orders: 1_138 },
  { month: "Dic", revenue: 32_800_000, orders: 1_246 },
]

export const categoryBreakdown = [
  { name: "Café caliente", share: 42, color: "var(--chart-1)" },
  { name: "Bebidas frías", share: 26, color: "var(--chart-2)" },
  { name: "Repostería", share: 21, color: "var(--chart-3)" },
  { name: "Merch", share: 11, color: "var(--chart-4)" },
]

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString()

export interface NotificationItem {
  id: string
  title: string
  description: string
  createdAt: string
  unread: boolean
}

export const notifications: NotificationItem[] = [
  {
    id: "n-1",
    title: "Nuevo pedido #CA-1051",
    description: "Valentina Ríos · Mesa 4 · $26.800",
    createdAt: minutesAgo(4),
    unread: true,
  },
  {
    id: "n-2",
    title: "Stock bajo en Mocaccino",
    description: "Quedan 18 unidades disponibles.",
    createdAt: minutesAgo(23),
    unread: true,
  },
  {
    id: "n-3",
    title: "Pedido #CA-1048 listo",
    description: "Andrés Molina · Mesa 2 · listo para entregar.",
    createdAt: minutesAgo(17),
    unread: false,
  },
]
