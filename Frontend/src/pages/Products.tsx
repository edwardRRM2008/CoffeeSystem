import { useMemo, useState } from "react"
import { useSearchParams } from "react-router"
import { Controller, useForm } from "react-hook-form"
import {
  PackageOpen,
  PencilLine,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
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
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { ImageSlot } from "@/components/media/ImageSlot"
import { PageHeader } from "@/components/common/PageHeader"
import { categoryLabels, categoryOrder } from "@/data/products"
import type { Product, ProductCategory } from "@/data/types"
import { useCreateProduct, useProducts, useUpdateProduct } from "@/hooks/use-cafe-data"
import { formatCurrency, formatNumber } from "@/lib/format"
import { cn } from "@/lib/utils"

type CategoryFilter = "all" | ProductCategory

const categoryOptions = categoryOrder.map((category) => ({
  value: category,
  label: categoryLabels[category],
}))

const filterOptions = [
  { value: "all", label: "Todas las categorías" },
  ...categoryOptions,
]

const delayClasses = ["", "delay-1", "delay-2", "delay-3"]

type ProductFormValues = {
  name: string
  description: string
  price: number
  stock: number
  category: ProductCategory
  image: string
  featured: boolean
}

function ProductForm({
  product,
  onDone,
}: {
  product: Product | null
  onDone: () => void
}) {
  const createMutation = useCreateProduct()
  const updateMutation = useUpdateProduct()
  const isPending = createMutation.isPending || updateMutation.isPending

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormValues>({
    defaultValues: product
      ? {
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
          category: product.category,
          image: product.image,
          featured: product.featured,
        }
      : {
          name: "",
          description: "",
          price: 8500,
          stock: 20,
          category: "cafe-caliente",
          image: "/assets/products/",
          featured: false,
        },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      if (product) {
        await updateMutation.mutateAsync({ id: product.id, input: values })
        toast.success("Producto actualizado", { description: values.name })
      } else {
        await createMutation.mutateAsync(values)
        toast.success("Producto creado", { description: values.name })
      }
      onDone()
    } catch {
      toast.error("No pudimos guardar el producto", {
        description: "Intenta de nuevo en unos segundos.",
      })
    }
  })

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <FieldGroup className="gap-4">
        <Field>
          <FieldLabel htmlFor="product-name">Nombre</FieldLabel>
          <Input
            id="product-name"
            placeholder="Latte de Vainilla"
            disabled={isPending}
            aria-invalid={Boolean(errors.name) || undefined}
            {...register("name", {
              required: "Ingresa un nombre.",
              minLength: { value: 2, message: "El nombre es demasiado corto." },
            })}
          />
          <FieldError errors={[errors.name]} />
        </Field>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field>
            <FieldLabel htmlFor="product-category">Categoría</FieldLabel>
            <Controller
              control={control}
              name="category"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(value) => {
                    if (value) field.onChange(value)
                  }}
                  items={categoryOptions}
                >
                  <SelectTrigger id="product-category" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categoryOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="product-price">Precio (COP)</FieldLabel>
            <Input
              id="product-price"
              type="number"
              inputMode="numeric"
              min={0}
              step={100}
              disabled={isPending}
              aria-invalid={Boolean(errors.price) || undefined}
              {...register("price", {
                required: "Ingresa un precio.",
                valueAsNumber: true,
                min: { value: 0, message: "El precio no puede ser negativo." },
              })}
            />
            <FieldError errors={[errors.price]} />
          </Field>

          <Field>
            <FieldLabel htmlFor="product-stock">Stock</FieldLabel>
            <Input
              id="product-stock"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              disabled={isPending}
              aria-invalid={Boolean(errors.stock) || undefined}
              {...register("stock", {
                required: "Ingresa el stock.",
                valueAsNumber: true,
                min: { value: 0, message: "El stock no puede ser negativo." },
              })}
            />
            <FieldError errors={[errors.stock]} />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="product-image">Ruta de la imagen</FieldLabel>
          <Input
            id="product-image"
            placeholder="/assets/products/mi-producto.jpg"
            disabled={isPending}
            className="font-mono text-xs"
            {...register("image")}
          />
          <FieldDescription>
            Coloca el archivo en{" "}
            <code className="font-mono text-[11px] text-foreground">
              public/assets/products/
            </code>{" "}
            y escribe aquí la ruta que empieza por <code className="font-mono text-[11px] text-foreground">/assets/</code>.
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="product-description">Descripción</FieldLabel>
          <Textarea
            id="product-description"
            rows={3}
            placeholder="Notas de cata, ingredientes o tamaño."
            className="min-h-20"
            disabled={isPending}
            aria-invalid={Boolean(errors.description) || undefined}
            {...register("description", {
              required: "Escribe una descripción breve.",
            })}
          />
          <FieldError errors={[errors.description]} />
        </Field>

        <Controller
          control={control}
          name="featured"
          render={({ field }) => (
            <div className="flex items-start gap-2.5">
              <Checkbox
                id="product-featured"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
                disabled={isPending}
                className="mt-0.5"
              />
              <div className="space-y-0.5">
                <FieldLabel htmlFor="product-featured" className="text-sm font-normal">
                  Destacar en el menú
                </FieldLabel>
                <FieldDescription>
                  Aparece en las recomendaciones del dashboard.
                </FieldDescription>
              </div>
            </div>
          )}
        />
      </FieldGroup>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onDone} disabled={isPending}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending && <Spinner />}
          {product ? "Guardar cambios" : "Crear producto"}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function Products() {
  const productsQuery = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState<CategoryFilter>("all")
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)

  const search = searchParams.get("q") ?? ""

  const updateSearch = (value: string) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (value) next.set("q", value)
        else next.delete("q")
        return next
      },
      { replace: true }
    )
  }

  const products = useMemo(() => productsQuery.data ?? [], [productsQuery.data])
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [products, category, search])

  const openCreate = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const openEdit = (product: Product) => {
    setEditing(product)
    setFormOpen(true)
  }

  const clearFilters = () => {
    updateSearch("")
    setCategory("all")
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Catálogo"
        title="Productos"
        description="Gestiona el menú de Cafe Andino: precios, stock y lo más vendido."
        actions={
          <Button onClick={openCreate}>
            <Plus />
            Nuevo producto
          </Button>
        }
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Buscar por nombre o descripción…"
            aria-label="Buscar productos"
            className="h-9 pl-8"
          />
        </div>

        <Select
          value={category}
          onValueChange={(value) =>
            setCategory((value as CategoryFilter | null) ?? "all")
          }
          items={filterOptions}
        >
          <SelectTrigger className="h-9 w-full sm:w-52" aria-label="Filtrar por categoría">
            <SlidersHorizontal className="size-3.5 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {filterOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <p className="text-sm text-muted-foreground sm:ml-auto">
          {filtered.length} de {products.length} productos
        </p>
      </div>

      {productsQuery.isPending ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="overflow-hidden pt-0">
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <CardHeader className="space-y-2">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-8 w-full" />
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-2">
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-7 w-20" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Empty className="border border-dashed bg-muted/20 py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <PackageOpen />
            </EmptyMedia>
            <EmptyTitle>Sin resultados</EmptyTitle>
            <EmptyDescription>
              No encontramos productos con esos filtros. Prueba con otro término o
              categoría.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Limpiar filtros
            </Button>
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((product, index) => (
            <Card
              key={product.id}
              className={cn(
                "group animate-rise overflow-hidden pt-0",
                delayClasses[index % 4]
              )}
            >
              <div className="relative">
                <ImageSlot
                  src={product.image}
                  alt={product.name}
                  label={categoryLabels[product.category]}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                />
                {product.featured && (
                  <Badge className="absolute top-3 left-3 z-10 bg-background/90 text-foreground shadow-sm backdrop-blur">
                    <Star className="size-3 fill-primary text-primary" />
                    Destacado
                  </Badge>
                )}
              </div>

              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-0.5">
                    <CardTitle className="font-heading truncate text-base">
                      {product.name}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {categoryLabels[product.category]}
                    </p>
                  </div>
                  <Badge
                    variant={product.stock === 0 ? "destructive" : "outline"}
                    className={cn(
                      "shrink-0",
                      product.stock > 0 &&
                        product.stock <= 10 &&
                        "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:text-amber-300"
                    )}
                  >
                    {product.stock === 0
                      ? "Agotado"
                      : product.stock <= 10
                        ? `Quedan ${product.stock}`
                        : `${product.stock} en stock`}
                  </Badge>
                </div>
                <CardDescription className="line-clamp-2 min-h-8 text-xs leading-relaxed">
                  {product.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="mt-auto flex items-center justify-between gap-2 pt-1">
                <div>
                  <p className="font-heading text-lg font-semibold tabular-nums">
                    {formatCurrency(product.price)}
                  </p>
                  <p className="text-[11px] text-muted-foreground tabular-nums">
                    {formatNumber(product.sales)} vendidos
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEdit(product)}
                  aria-label={`Editar ${product.name}`}
                >
                  <PencilLine />
                  Editar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-lg">
              {editing ? "Editar producto" : "Nuevo producto"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Actualiza la información, el precio o la imagen del producto."
                : "Agrega un nuevo producto al menú de Cafe Andino."}
            </DialogDescription>
          </DialogHeader>
          {formOpen && (
            <ProductForm
              key={editing?.id ?? "new"}
              product={editing}
              onDone={() => setFormOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
