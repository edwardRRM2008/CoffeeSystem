import type { Order, OrderStatus } from "./types"

const minutesAgo = (minutes: number) =>
  new Date(Date.now() - minutes * 60_000).toISOString()

export const orderStatusLabels: Record<OrderStatus, string> = {
  pendiente: "Pendiente",
  preparando: "Preparando",
  listo: "Listo",
  entregado: "Entregado",
  cancelado: "Cancelado",
}

export const orderStatusOrder: OrderStatus[] = [
  "pendiente",
  "preparando",
  "listo",
  "entregado",
  "cancelado",
]

export const initialOrders: Order[] = [
  {
    id: "CA-1051",
    customer: "Valentina Ríos",
    customerEmail: "valentina.rios@correo.co",
    items: [
      { productId: "p-latte-vainilla", name: "Latte de Vainilla", quantity: 2, unitPrice: 9800 },
      { productId: "p-croissant", name: "Croissant de Mantequilla", quantity: 1, unitPrice: 7200 },
    ],
    status: "pendiente",
    paymentMethod: "tarjeta",
    channel: "mesa",
    createdAt: minutesAgo(4),
    total: 26800,
  },
  {
    id: "CA-1050",
    customer: "Mateo Herrera",
    customerEmail: "mateo.herrera@correo.co",
    items: [
      { productId: "p-cold-brew", name: "Cold Brew de Naranja", quantity: 1, unitPrice: 9500 },
      { productId: "p-alfajor", name: "Alfajor de Dulce de Leche", quantity: 2, unitPrice: 4500 },
    ],
    status: "preparando",
    paymentMethod: "efectivo",
    channel: "para-llevar",
    createdAt: minutesAgo(9),
    total: 18500,
  },
  {
    id: "CA-1049",
    customer: "Sofía Cárdenas",
    customerEmail: "sofia.cardenas@correo.co",
    items: [
      { productId: "p-mocaccino", name: "Mocaccino de Cacao", quantity: 1, unitPrice: 10500 },
      { productId: "p-torta-zanahoria", name: "Torta de Zanahoria", quantity: 1, unitPrice: 11500 },
    ],
    status: "preparando",
    paymentMethod: "transferencia",
    channel: "domicilio",
    createdAt: minutesAgo(14),
    total: 22000,
  },
  {
    id: "CA-1048",
    customer: "Andrés Molina",
    customerEmail: "andres.molina@correo.co",
    items: [
      { productId: "p-espresso", name: "Espresso Andino", quantity: 1, unitPrice: 5200 },
      { productId: "p-capuchino", name: "Capuchino Clásico", quantity: 1, unitPrice: 8500 },
      { productId: "p-croissant", name: "Croissant de Mantequilla", quantity: 1, unitPrice: 7200 },
    ],
    status: "listo",
    paymentMethod: "tarjeta",
    channel: "mesa",
    createdAt: minutesAgo(19),
    total: 20900,
  },
  {
    id: "CA-1047",
    customer: "Camila Torres",
    customerEmail: "camila.torres@correo.co",
    items: [
      { productId: "p-limonada-cafe", name: "Limonada de Café", quantity: 2, unitPrice: 8900 },
    ],
    status: "entregado",
    paymentMethod: "efectivo",
    channel: "para-llevar",
    createdAt: minutesAgo(28),
    total: 17800,
  },
  {
    id: "CA-1046",
    customer: "Juan Pablo Ruiz",
    customerEmail: "juanp.ruiz@correo.co",
    items: [
      { productId: "p-cortado", name: "Cortado de Panela", quantity: 2, unitPrice: 6800 },
      { productId: "p-torta-zanahoria", name: "Torta de Zanahoria", quantity: 2, unitPrice: 11500 },
    ],
    status: "entregado",
    paymentMethod: "tarjeta",
    channel: "mesa",
    createdAt: minutesAgo(41),
    total: 36600,
  },
  {
    id: "CA-1045",
    customer: "Laura Gómez",
    customerEmail: "laura.gomez@correo.co",
    items: [
      { productId: "p-granos-250", name: "Granos de Origen · 250 g", quantity: 1, unitPrice: 36000 },
      { productId: "p-cold-brew", name: "Cold Brew de Naranja", quantity: 1, unitPrice: 9500 },
    ],
    status: "entregado",
    paymentMethod: "transferencia",
    channel: "domicilio",
    createdAt: minutesAgo(70),
    total: 45500,
  },
  {
    id: "CA-1044",
    customer: "Daniela Pardo",
    customerEmail: "daniela.pardo@correo.co",
    items: [
      { productId: "p-affogato", name: "Affogato", quantity: 2, unitPrice: 11000 },
      { productId: "p-alfajor", name: "Alfajor de Dulce de Leche", quantity: 1, unitPrice: 4500 },
    ],
    status: "entregado",
    paymentMethod: "tarjeta",
    channel: "mesa",
    createdAt: minutesAgo(85),
    total: 26500,
  },
  {
    id: "CA-1043",
    customer: "Sebastián León",
    customerEmail: "sebastian.leon@correo.co",
    items: [
      { productId: "p-capuchino", name: "Capuchino Clásico", quantity: 1, unitPrice: 8500 },
    ],
    status: "cancelado",
    paymentMethod: "efectivo",
    channel: "domicilio",
    createdAt: minutesAgo(100),
    total: 8500,
  },
  {
    id: "CA-1042",
    customer: "María Fernanda Castro",
    customerEmail: "mf.castro@correo.co",
    items: [
      { productId: "p-taza-andina", name: "Taza de Cerámica Andina", quantity: 1, unitPrice: 42000 },
      { productId: "p-espresso", name: "Espresso Andino", quantity: 1, unitPrice: 5200 },
    ],
    status: "entregado",
    paymentMethod: "tarjeta",
    channel: "mesa",
    createdAt: minutesAgo(120),
    total: 47200,
  },
  {
    id: "CA-1041",
    customer: "Nicolás Vega",
    customerEmail: "nicolas.vega@correo.co",
    items: [
      { productId: "p-latte-vainilla", name: "Latte de Vainilla", quantity: 1, unitPrice: 9800 },
    ],
    status: "cancelado",
    paymentMethod: "transferencia",
    channel: "para-llevar",
    createdAt: minutesAgo(140),
    total: 9800,
  },
  {
    id: "CA-1040",
    customer: "Paula Mendoza",
    customerEmail: "paula.mendoza@correo.co",
    items: [
      { productId: "p-cold-brew", name: "Cold Brew de Naranja", quantity: 1, unitPrice: 9500 },
      { productId: "p-croissant", name: "Croissant de Mantequilla", quantity: 1, unitPrice: 7200 },
      { productId: "p-alfajor", name: "Alfajor de Dulce de Leche", quantity: 1, unitPrice: 4500 },
    ],
    status: "entregado",
    paymentMethod: "efectivo",
    channel: "mesa",
    createdAt: minutesAgo(165),
    total: 21200,
  },
]

export const paymentLabels: Record<Order["paymentMethod"], string> = {
  efectivo: "Efectivo",
  tarjeta: "Tarjeta",
  transferencia: "Transferencia",
}

export const channelLabels: Record<Order["channel"], string> = {
  mesa: "En mesa",
  "para-llevar": "Para llevar",
  domicilio: "Domicilio",
}
