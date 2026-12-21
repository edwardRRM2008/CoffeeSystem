import { Copy, Info } from "lucide-react"
import { toast } from "sonner"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/common/PageHeader"
import { ImageSlot } from "@/components/media/ImageSlot"
import { gallerySlots } from "@/data/images"

export function Gallery() {
  const copyPath = async (src: string) => {
    const path = `public${src}`
    try {
      await navigator.clipboard.writeText(path)
      toast.success("Ruta copiada", { description: path })
    } catch {
      toast.error("No pudimos copiar la ruta", { description: path })
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Identidad"
        title="Galería"
        description="Espacios reservados para las fotos de Cafe Andino. Cuando agregues tus archivos, reemplazarán a los marcadores."
        actions={<Badge variant="secondary">{gallerySlots.length} espacios</Badge>}
      />

      <Alert className="border-primary/20 bg-primary/5 animate-rise">
        <Info />
        <AlertTitle>Cómo vincular tus imágenes</AlertTitle>
        <AlertDescription>
          <p className="leading-relaxed">
            Guarda cada foto en{" "}
            <code className="font-mono text-[11px] text-foreground">
              public/assets/gallery/
            </code>{" "}
            con el mismo nombre que aparece en cada tarjeta. La lista completa de rutas
            vive en{" "}
            <code className="font-mono text-[11px] text-foreground">
              src/data/images.ts
            </code>
            : en cuanto el archivo exista, se mostrará automáticamente.
          </p>
        </AlertDescription>
      </Alert>

      <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
        {gallerySlots.map((slot, index) => (
          <figure
            key={slot.id}
            className="animate-rise mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xs"
            style={{ animationDelay: `${(index % 4) * 60}ms` }}
          >
            <ImageSlot
              src={slot.src}
              alt={slot.alt}
              label={slot.label}
              className={`w-full ${slot.ratio}`}
              imgClassName="transition-transform duration-700 hover:scale-[1.03]"
            />
            <figcaption className="flex items-start justify-between gap-3 p-3.5">
              <div className="min-w-0 space-y-0.5">
                <p className="font-heading text-sm font-medium">{slot.label}</p>
                <p className="text-xs text-muted-foreground">{slot.caption}</p>
                <p className="truncate font-mono text-[10px] text-muted-foreground/80">
                  public{slot.src}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon-sm"
                className="shrink-0 text-muted-foreground hover:text-foreground"
                aria-label={`Copiar ruta de ${slot.label}`}
                onClick={() => copyPath(slot.src)}
              >
                <Copy className="size-3.5" />
              </Button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
