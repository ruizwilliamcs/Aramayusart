'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Header } from '@components/layout/Header'
import { Sidebar } from '@components/layout/Sidebar'
import { Footer } from '@components/layout/Footer'
import { AuthDrawer } from '@components/auth/AuthDrawer'

/**
 * Envuelve las rutas públicas con arquitectura semántica HTML5:
 * Skip Link -> <header> -> <Sidebar /> -> <main id="main-content"> -> <footer>.
 * Las rutas de /auth/* y /admin/* conservan su propio layout.
 */
export function ConditionalShell({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isAuthRoute = path.startsWith('/auth')
  const isAdminRoute = path.startsWith('/admin')
  const showShell = !isAuthRoute && !isAdminRoute

  return (
    <>
      {showShell && (
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
      )}
      {showShell && <Header onOpenSidebar={() => setSidebarOpen(true)} />}
      {showShell && (
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>
      {showShell && <Footer />}
      {showShell && <AuthDrawer />}
    </>
  )
}
