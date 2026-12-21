import { useState, type ReactNode } from "react"
import { ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type ImageSlotProps = {
  src?: string
  alt: string
  label?: string
  className?: string
  imgClassName?: string
  overlay?: ReactNode
  /** Hides the file path hint — useful for small or decorative slots. */
  compact?: boolean
}

/**
 * Renders an image when the file exists, otherwise a labeled placeholder that
 * points to where the asset should live inside `public/`.
 */
export function ImageSlot({
  src,
  alt,
  label,
  className,
  imgClassName,
  overlay,
  compact = false,
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false)
  const showPlaceholder = !src || failed

  return (
    <div className={cn("relative isolate overflow-hidden bg-muted/50", className)}>
      {showPlaceholder ? (
        <div
          role="img"
          aria-label={`${alt} (imagen pendiente)`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 border border-dashed border-border/90 bg-[radial-gradient(circle_at_25%_15%,color-mix(in_oklch,var(--accent)_85%,transparent),transparent_62%)] p-4 text-center"
        >
          <span
            className={cn(
              "flex items-center justify-center rounded-full bg-background/85 text-muted-foreground ring-1 ring-border",
              compact ? "size-8" : "size-10"
            )}
          >
            <ImageIcon className={compact ? "size-3.5" : "size-4"} />
          </span>
          <div className="space-y-1">
            {!compact && (
              <p className="text-xs font-medium text-foreground/80">{label ?? alt}</p>
            )}
            {!compact && src && (
              <p className="max-w-60 font-mono text-[10px] leading-tight break-all text-muted-foreground/85">
                public{src}
              </p>
            )}
          </div>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={cn("size-full object-cover", imgClassName)}
        />
      )}
      {overlay}
    </div>
  )
}
