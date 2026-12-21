import { useEffect } from "react"
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router"
import { AuthLayout } from "@/layouts/AuthLayout"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import { useAuth } from "@/lib/auth"
import { Customers } from "@/pages/Customers"
import { Dashboard } from "@/pages/Dashboard"
import { Gallery } from "@/pages/Gallery"
import { Login } from "@/pages/Login"
import { NotFound } from "@/pages/NotFound"
import { Orders } from "@/pages/Orders"
import { Products } from "@/pages/Products"
import { Register } from "@/pages/Register"
import { Settings } from "@/pages/Settings"

const pageTitles: Record<string, string> = {
  "/dashboard": "Resumen",
  "/orders": "Pedidos",
  "/products": "Productos",
  "/customers": "Clientes",
  "/gallery": "Galería",
  "/settings": "Ajustes",
  "/login": "Iniciar sesión",
  "/register": "Crear cuenta",
}

function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    const title = pageTitles[pathname]
    document.title = title ? `${title} · Cafe Andino` : "Cafe Andino"
  }, [pathname])

  return null
}

function ProtectedRoute() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return <Outlet />
}

function GuestRoute() {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  return <Outlet />
}

export function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<GuestRoute />}>
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/products" element={<Products />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}
