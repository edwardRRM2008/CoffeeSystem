import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  createProduct,
  fetchCustomers,
  fetchOrders,
  fetchProducts,
  updateProduct,
  type ProductInput,
} from "@/services/api"

export function useProducts() {
  return useQuery({ queryKey: ["products"], queryFn: fetchProducts })
}

export function useOrders() {
  return useQuery({ queryKey: ["orders"], queryFn: fetchOrders })
}

export function useCustomers() {
  return useQuery({ queryKey: ["customers"], queryFn: fetchCustomers })
}

export function useCreateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: ProductInput) => createProduct(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  })
}

export function useUpdateProduct() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: ProductInput }) =>
      updateProduct(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  })
}
