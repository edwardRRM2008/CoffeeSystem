export type ProductCategory =
  | "cafe-caliente"
  | "bebida-fria"
  | "reposteria"
  | "merch"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  stock: number
  category: ProductCategory
  image: string
  featured: boolean
  sales: number
}

export type OrderStatus =
  | "pendiente"
  | "preparando"
  | "listo"
  | "entregado"
  | "cancelado"

export type PaymentMethod = "efectivo" | "tarjeta" | "transferencia"

export type OrderChannel = "mesa" | "para-llevar" | "domicilio"

export interface OrderItem {
  productId: string
  name: string
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  customer: string
  customerEmail: string
  items: OrderItem[]
  status: OrderStatus
  paymentMethod: PaymentMethod
  channel: OrderChannel
  createdAt: string
  total: number
}

export type CustomerTier = "bronce" | "plata" | "oro"

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  orders: number
  totalSpent: number
  tier: CustomerTier
  lastVisit: string
  joinedAt: string
}
