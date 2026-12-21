import { initialCustomers } from "@/data/customers"
import { initialOrders } from "@/data/orders"
import { initialProducts } from "@/data/products"
import type { Customer, Order, Product, ProductCategory } from "@/data/types"

/**
 * In-memory mock API. Every function is async and returns cloned data so the
 * UI layer can be swapped to a real backend without touching the components.
 */

const LATENCY = 420

let products: Product[] = [...initialProducts]
const orders: Order[] = [...initialOrders]
const customers: Customer[] = [...initialCustomers]

function respond<T>(payload: T, latency = LATENCY): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(payload)), latency)
  })
}

export interface ProductInput {
  name: string
  description: string
  price: number
  stock: number
  category: ProductCategory
  image: string
  featured: boolean
}

export function fetchProducts(): Promise<Product[]> {
  return respond(products)
}

export function fetchOrders(): Promise<Order[]> {
  return respond(orders)
}

export function fetchCustomers(): Promise<Customer[]> {
  return respond(customers)
}

export function createProduct(input: ProductInput): Promise<Product> {
  const created: Product = {
    id: `p-${Date.now()}`,
    sales: 0,
    ...input,
  }
  products = [created, ...products]
  return respond(created, 320)
}

export function updateProduct(id: string, input: ProductInput): Promise<Product> {
  let updated: Product | undefined

  products = products.map((product) => {
    if (product.id !== id) return product
    updated = { ...product, ...input }
    return updated
  })

  if (!updated) {
    return Promise.reject(new Error("Producto no encontrado"))
  }
  return respond(updated, 320)
}
