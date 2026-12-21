import { useState } from "react"
import { useForm } from "react-hook-form"
import {
  Bell,
  Check,
  Monitor,
  Moon,
  Palette,
  Sun,
  UserRound,
  type LucideIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/common/PageHeader"
import { imageSlots } from "@/data/images"
import { useAuth } from "@/lib/auth"
import { initials } from "@/lib/format"
import { useTheme, type Theme } from "@/lib/theme"
import { cn } from "@/lib/utils"

type TabValue = "perfil" | "apariencia" | "notificaciones"

type ProfileValues = {
  name: string
  location: string
}

function ProfileSection() {
  const { user, updateProfile } = useAuth()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    defaultValues: {
      name: user?.name ?? "",
      location: user?.location ?? "",
    },
  })

  if (!user) return null

  const onSubmit = handleSubmit(async (values) => {
    try {
      await updateProfile(values)
      toast.success("Perfil actualizado", {
        description: "Tus cambios se guardaron en este dispositivo.",
      })
    } catch {
      toast.error("No pudimos actualizar tu perfil")
    }
  })

  return (
    <Card className="animate-rise">
      <CardHeader>
        <CardTitle className="font-heading text-lg">Perfil</CardTitle>
        <CardDescription>Cómo te ven tus compañeros y el panel de Cafe Andino.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col gap-4 rounded-xl border border-border/70 bg-muted/25 p-4 sm:flex-row sm:items-center">
          <Avatar size="lg">
            <AvatarImage src={imageSlots.profileAvatar.src} alt={user.name} />
            <AvatarFallback>{initials(user.name)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-base font-medium">{user.name}</p>
              <Badge variant="secondary">{user.role}</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <p className="font-mono text-[10px] break-all text-muted-foreground/80">
              public{imageSlots.profileAvatar.src}
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <FieldGroup className="gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="profile-name">Nombre</FieldLabel>
                <Input
                  id="profile-name"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.name) || undefined}
                  {...register("name", {
                    required: "Escribe tu nombre.",
                    minLength: { value: 3, message: "El nombre es demasiado corto." },
                  })}
                />
                <FieldError errors={[errors.name]} />
              </Field>

              <Field>
                <FieldLabel htmlFor="profile-email">Correo electrónico</FieldLabel>
                <Input id="profile-email" value={user.email} readOnly disabled />
                <FieldDescription>
                  El correo de acceso no se cambia en esta demo.
                </FieldDescription>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="profile-location">Sede o cafetería</FieldLabel>
              <Input
                id="profile-location"
                disabled={isSubmitting}
                aria-invalid={Boolean(errors.location) || undefined}
                {...register("location", { required: "Indica tu sede." })}
              />
              <FieldError errors={[errors.location]} />
            </Field>
          </FieldGroup>

          <div className="flex justify-end">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Spinner />
                  Guardando…
                </>
              ) : (
                "Guardar cambios"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

const themeOptions: Array<{
  value: Theme
  label: string
  description: string
  icon: LucideIcon
}> = [
  { value: "light", label: "Claro", description: "Luz cálida de mañana.", icon: Sun },
  { value: "dark", label: "Oscuro", description: "Ideal para turnos nocturnos.", icon: Moon },
  { value: "system", label: "Sistema", description: "Sigue la preferencia del equipo.", icon: Monitor },
]

const swatches = [
  { label: "Fondo", color: "var(--background)" },
  { label: "Primario", color: "var(--primary)" },
  { label: "Acento", color: "var(--accent)" },
  { label: "Caramelo", color: "var(--chart-2)" },
]

function AppearanceSection() {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const activeLabel = themeOptions.find((option) => option.value === theme)?.label ?? "Sistema"

  return (
    <Card className="animate-rise">
      <CardHeader>
        <CardTitle className="font-heading text-lg">Apariencia</CardTitle>
        <CardDescription>
          Elige cómo se ve el panel. Tu preferencia se guarda en este dispositivo.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {themeOptions.map((option) => {
            const active = theme === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(option.value)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border bg-card hover:bg-muted/50"
                )}
              >
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-lg",
                    active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  <option.icon className="size-4" />
                </span>
                <span className="flex w-full items-center justify-between gap-2 text-sm font-medium">
                  {option.label}
                  {active && <Check className="size-4 text-primary" />}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {option.description}
                </span>
              </button>
            )
          })}
        </div>

        <Separator />

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-muted-foreground">
          {swatches.map((swatch) => (
            <span key={swatch.label} className="flex items-center gap-2">
              <span
                className="size-4 rounded-full ring-1 ring-border"
                style={{ backgroundColor: swatch.color }}
                aria-hidden="true"
              />
              {swatch.label}
            </span>
          ))}
          <span className="sm:ml-auto">
            Tema activo:{" "}
            <span className="font-medium text-foreground">{activeLabel}</span> (
            {resolvedTheme === "dark" ? "oscuro" : "claro"})
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

const notificationOptions = [
  {
    key: "orders",
    title: "Nuevos pedidos",
    description: "Avisarme cuando entre un pedido a la barra.",
  },
  {
    key: "stock",
    title: "Alertas de stock",
    description: "Cuando un producto esté por agotarse.",
  },
  {
    key: "summary",
    title: "Resumen semanal",
    description: "Un correo con ventas y productos estrella cada lunes.",
  },
  {
    key: "marketing",
    title: "Novedades de Cafe Andino",
    description: "Mejoras y funciones nuevas del panel.",
  },
] as const

type NotificationKey = (typeof notificationOptions)[number]["key"]

const defaultPreferences: Record<NotificationKey, boolean> = {
  orders: true,
  stock: true,
  summary: false,
  marketing: false,
}

function NotificationsSection() {
  const [preferences, setPreferences] = useState(defaultPreferences)

  return (
    <Card className="animate-rise">
      <CardHeader>
        <CardTitle className="font-heading text-lg">Notificaciones</CardTitle>
        <CardDescription>
          Decide qué avisos quieres recibir mientras atiendes la cafetería.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {notificationOptions.map((option) => (
            <div
              key={option.key}
              className="flex items-start justify-between gap-4 rounded-xl border border-border/70 bg-card p-4"
            >
              <div className="space-y-0.5">
                <p className="text-sm font-medium">{option.title}</p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {option.description}
                </p>
              </div>
              <Switch
                checked={preferences[option.key]}
                onCheckedChange={(checked) =>
                  setPreferences((previous) => ({
                    ...previous,
                    [option.key]: checked,
                  }))
                }
                aria-label={option.title}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setPreferences(defaultPreferences)
              toast.info("Preferencias restablecidas")
            }}
          >
            Restablecer
          </Button>
          <Button
            type="button"
            onClick={() =>
              toast.success("Preferencias guardadas", {
                description: "Aplican solo en este dispositivo.",
              })
            }
          >
            Guardar preferencias
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function Settings() {
  const [tab, setTab] = useState<TabValue>("perfil")

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Sistema"
        title="Ajustes"
        description="Personaliza tu perfil, la apariencia del panel y tus notificaciones."
      />

      <Tabs
        value={tab}
        onValueChange={(value) => setTab(value as TabValue)}
        className="gap-4"
      >
        <TabsList className="max-w-full overflow-x-auto">
          <TabsTrigger value="perfil">
            <UserRound />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="apariencia">
            <Palette />
            Apariencia
          </TabsTrigger>
          <TabsTrigger value="notificaciones">
            <Bell />
            Notificaciones
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfil">
          <ProfileSection />
        </TabsContent>
        <TabsContent value="apariencia">
          <AppearanceSection />
        </TabsContent>
        <TabsContent value="notificaciones">
          <NotificationsSection />
        </TabsContent>
      </Tabs>
    </div>
  )
}
