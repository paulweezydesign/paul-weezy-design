import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { Sidebar } from "./Sidebar"
import { Toaster } from "./ui/toaster"

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-background to-secondary/20">
      <Header />
      <div className="flex flex-1 pt-16">
        <Sidebar className="fixed left-0 top-16 z-30 h-[calc(100vh-4rem)]" />
        <main className="flex-1 overflow-y-auto p-6 md:pl-72">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
      <Footer />
      <Toaster />
    </div>
  )
}