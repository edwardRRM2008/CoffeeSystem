import { Outlet } from "react-router"
import { Navbar } from "@/layouts/Navbar"
import { Sidebar } from "@/layouts/Sidebar"
import { Footer } from "@/layouts/Footer"

export function DashboardLayout() {
  return (
    <div className="min-h-svh bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-sidebar-border bg-sidebar lg:block">
        <Sidebar />
      </aside>

      <div className="flex min-h-svh flex-col lg:pl-64">
        <Navbar />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-7xl">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}
