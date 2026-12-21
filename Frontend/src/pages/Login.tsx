import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { ArrowRight, CircleAlert, Mail, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { PasswordInput } from "@/components/common/PasswordInput"
import { DEMO_CREDENTIALS, useAuth } from "@/lib/auth"

type LoginFormValues = {
  email: string
  password: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [formError, setFormError] = useState<string | null>(null)
  const [forgotOpen, setForgotOpen] = useState(false)
  const [forgotEmail, setForgotEmail] = useState("")

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  })

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null)
    try {
      const session = await login(values)
      const firstName = session.name.split(" ")[0]
      toast.success(`Bienvenido, ${firstName}`, {
        description: "Tu panel está listo para la jornada.",
      })
      const from = (location.state as { from?: { pathname?: string } } | null)?.from
        ?.pathname
      navigate(from ?? "/dashboard", { replace: true })
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "No pudimos iniciar sesión."
      )
    }
  })

  const fillDemoCredentials = () => {
    setValue("email", DEMO_CREDENTIALS.email, { shouldValidate: true })
    setValue("password", DEMO_CREDENTIALS.password, { shouldValidate: true })
    setFormError(null)
  }

  const handleForgotPassword = () => {
    if (!EMAIL_PATTERN.test(forgotEmail.trim())) {
      toast.error("Escribe un correo válido para enviarte el enlace.")
      return
    }
    toast.success("Enlace enviado", {
      description: `Revisa la bandeja de ${forgotEmail.trim()}.`,
    })
    setForgotOpen(false)
    setForgotEmail("")
  }

  return (
    <div className="animate-rise space-y-7">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
          Panel de gestión
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
          Bienvenido de vuelta
        </h1>
        <p className="text-sm text-muted-foreground">
          Ingresa tus credenciales para gestionar Cafe Andino.
        </p>
      </div>

      <Alert className="border-primary/20 bg-primary/5">
        <Sparkles />
        <AlertTitle>Cuenta de demostración</AlertTitle>
        <AlertDescription>
          <p className="font-mono text-xs">
            {DEMO_CREDENTIALS.email} · {DEMO_CREDENTIALS.password}
          </p>
          <Button
            type="button"
            variant="link"
            size="xs"
            className="mt-1 h-auto px-0 text-xs"
            onClick={fillDemoCredentials}
          >
            Usar credenciales
          </Button>
        </AlertDescription>
      </Alert>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {formError && (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>No se pudo iniciar sesión</AlertTitle>
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}

        <FieldGroup className="gap-4">
          <Field>
            <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="tu@cafeandino.co"
                className="h-10 pl-8"
                aria-invalid={Boolean(errors.email) || undefined}
                {...register("email", {
                  required: "Ingresa tu correo.",
                  pattern: {
                    value: EMAIL_PATTERN,
                    message: "Escribe un correo válido.",
                  },
                })}
              />
            </div>
            <FieldError errors={[errors.email]} />
          </Field>

          <Field>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel htmlFor="password">Contraseña</FieldLabel>
              <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
                <DialogTrigger
                  render={
                    <Button
                      type="button"
                      variant="link"
                      size="xs"
                      className="h-auto px-0 text-xs"
                    />
                  }
                >
                  ¿Olvidaste tu contraseña?
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Recupera tu acceso</DialogTitle>
                    <DialogDescription>
                      Escribe tu correo y te enviaremos un enlace para restablecer tu
                      contraseña.
                    </DialogDescription>
                  </DialogHeader>
                  <Field>
                    <FieldLabel htmlFor="forgot-email">Correo electrónico</FieldLabel>
                    <Input
                      id="forgot-email"
                      type="email"
                      placeholder="tu@cafeandino.co"
                      value={forgotEmail}
                      onChange={(event) => setForgotEmail(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") handleForgotPassword()
                      }}
                    />
                    <FieldDescription>
                      Te escribiremos a la dirección registrada en tu cuenta.
                    </FieldDescription>
                  </Field>
                  <DialogFooter>
                    <Button type="button" onClick={handleForgotPassword}>
                      Enviar enlace
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <PasswordInput
              id="password"
              autoComplete="current-password"
              placeholder="••••••••"
              invalid={Boolean(errors.password)}
              {...register("password", { required: "Ingresa tu contraseña." })}
            />
            <FieldError errors={[errors.password]} />
          </Field>
        </FieldGroup>

        <Button type="submit" className="h-10 w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Spinner />
              Ingresando…
            </>
          ) : (
            <>
              Iniciar sesión
              <ArrowRight />
            </>
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        ¿Primera vez en Cafe Andino?{" "}
        <Link
          to="/register"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Crea tu cuenta
        </Link>
      </p>
    </div>
  )
}
