import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { Controller, useForm } from "react-hook-form"
import { ArrowRight, Check, CircleAlert } from "lucide-react"
import { toast } from "sonner"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { PasswordInput } from "@/components/common/PasswordInput"
import { useAuth } from "@/lib/auth"

type RegisterFormValues = {
  name: string
  email: string
  password: string
  confirmPassword: string
  terms: boolean
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const benefits = [
  "Pedidos y barra en tiempo real",
  "Control de inventario y productos",
  "Clientes frecuentes y fidelización",
]

export function Register() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [formError, setFormError] = useState<string | null>(null)

  const {
    register,
    control,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  })

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null)
    try {
      const session = await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
      })
      const firstName = session.name.split(" ")[0]
      toast.success("Cuenta creada", {
        description: `Bienvenido a Cafe Andino, ${firstName}.`,
      })
      navigate("/dashboard", { replace: true })
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "No pudimos crear tu cuenta."
      )
    }
  })

  return (
    <div className="animate-rise space-y-7">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-primary uppercase">
          Nuevo por aquí
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-balance">
          Crea tu cuenta
        </h1>
        <p className="text-sm text-muted-foreground">
          Empieza a gestionar tu cafetería en minutos.
        </p>
      </div>

      <ul className="grid gap-2 text-sm text-muted-foreground">
        {benefits.map((benefit) => (
          <li key={benefit} className="flex items-center gap-2">
            <span className="flex size-4.5 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Check className="size-3" strokeWidth={2.5} />
            </span>
            {benefit}
          </li>
        ))}
      </ul>

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {formError && (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertTitle>No se pudo crear la cuenta</AlertTitle>
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}

        <FieldGroup className="gap-4">
          <Field>
            <FieldLabel htmlFor="name">Nombre completo</FieldLabel>
            <Input
              id="name"
              autoComplete="name"
              placeholder="Camila Restrepo"
              className="h-10"
              aria-invalid={Boolean(errors.name) || undefined}
              {...register("name", {
                required: "Escribe tu nombre completo.",
                minLength: { value: 3, message: "El nombre es demasiado corto." },
              })}
            />
            <FieldError errors={[errors.name]} />
          </Field>

          <Field>
            <FieldLabel htmlFor="register-email">Correo electrónico</FieldLabel>
            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder="tu@cafeandino.co"
              className="h-10"
              aria-invalid={Boolean(errors.email) || undefined}
              {...register("email", {
                required: "Ingresa tu correo.",
                pattern: {
                  value: EMAIL_PATTERN,
                  message: "Escribe un correo válido.",
                },
              })}
            />
            <FieldError errors={[errors.email]} />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="register-password">Contraseña</FieldLabel>
              <PasswordInput
                id="register-password"
                autoComplete="new-password"
                placeholder="Mínimo 8 caracteres"
                invalid={Boolean(errors.password)}
                {...register("password", {
                  required: "Crea una contraseña.",
                  minLength: {
                    value: 8,
                    message: "Usa al menos 8 caracteres.",
                  },
                })}
              />
              <FieldError errors={[errors.password]} />
            </Field>

            <Field>
              <FieldLabel htmlFor="confirm-password">Confirmar contraseña</FieldLabel>
              <PasswordInput
                id="confirm-password"
                autoComplete="new-password"
                placeholder="Repite tu contraseña"
                invalid={Boolean(errors.confirmPassword)}
                {...register("confirmPassword", {
                  required: "Confirma tu contraseña.",
                  validate: (value) =>
                    value === getValues("password") || "Las contraseñas no coinciden.",
                })}
              />
              <FieldError errors={[errors.confirmPassword]} />
            </Field>
          </div>

          <Field data-invalid={Boolean(errors.terms) || undefined}>
            <Controller
              control={control}
              name="terms"
              rules={{
                validate: (value) =>
                  value === true || "Debes aceptar los términos para continuar.",
              }}
              render={({ field }) => (
                <div className="flex items-start gap-2.5">
                  <Checkbox
                    id="terms"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked === true)}
                    aria-invalid={Boolean(errors.terms) || undefined}
                    className="mt-0.5"
                  />
                  <div className="space-y-1">
                    <FieldLabel
                      htmlFor="terms"
                      className="text-sm leading-snug font-normal text-muted-foreground"
                    >
                      Acepto los{" "}
                      <span className="font-medium text-foreground underline underline-offset-4">
                        términos y condiciones
                      </span>{" "}
                      y la{" "}
                      <span className="font-medium text-foreground underline underline-offset-4">
                        política de privacidad
                      </span>
                      .
                    </FieldLabel>
                    <FieldError errors={[errors.terms]} />
                  </div>
                </div>
              )}
            />
          </Field>
        </FieldGroup>

        <Button type="submit" className="h-10 w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Spinner />
              Creando cuenta…
            </>
          ) : (
            <>
              Crear mi cuenta
              <ArrowRight />
            </>
          )}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        ¿Ya tienes una cuenta?{" "}
        <Link
          to="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Inicia sesión
        </Link>
      </p>
    </div>
  )
}
