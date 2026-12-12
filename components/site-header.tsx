"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Menu, X, Search } from "lucide-react"

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Cerrar el menú móvil con la tecla Escape
  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  const menuItems = [
    { name: "Inicio", href: "/" },
    { name: "Quienes somos", href: "/quienes-somos" },
    { name: "Catálogo", href: "/catalogo" },
    { name: "Colecciones", href: "/colecciones" },
    { name: "Envío de proyectos", href: "/envio-proyectos" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-gray-800 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Logo y marca */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
            <Image
              src="/fa-blanco2.png"
              alt="FA Editorial Logo"
              width={32}
              height={32}
              className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 object-contain"
            />
            <span className="font-light text-base sm:text-lg md:text-xl text-[#E6D690] tracking-wide">EDITORIAL</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <nav className="flex items-center space-x-6 xl:space-x-8" aria-label="Menú principal">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-[#E6D690] transition-colors duration-200 text-sm font-medium tracking-wide"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <Link
              href="/certamen-nini-bernardello"
              className="inline-flex items-center justify-center rounded-xl border border-[#E6D690] px-4 py-2 text-sm font-semibold tracking-wide text-[#E6D690] hover:bg-[#E6D690] hover:text-black transition-colors shadow-sm"
            >
              Certamen
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Botón de búsqueda para móvil */}
            <Link
              href="/catalogo#buscar"
              className="text-gray-300 hover:text-[#E6D690] transition-colors duration-200 lg:hidden p-2"
              aria-label="Buscar en el catálogo"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </Link>

            {/* Botón de menú hamburguesa */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-300 hover:text-[#E6D690] transition-colors duration-200 p-2"
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
              aria-controls="menu-movil"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu - Mejorado */}
        {isMenuOpen && (
          <div id="menu-movil" className="lg:hidden border-t border-gray-800 bg-black/95 backdrop-blur-sm">
            <nav className="px-4 py-4 space-y-1" aria-label="Menú principal">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-300 hover:text-[#E6D690] hover:bg-gray-800/50 transition-all duration-200 text-base font-medium tracking-wide py-3 px-3 rounded-lg"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/certamen-nini-bernardello"
                onClick={() => setIsMenuOpen(false)}
                className="block text-black bg-[#E6D690] hover:bg-[#E6D690]/90 transition-colors duration-200 text-base font-semibold tracking-wide py-3 px-3 rounded-lg"
              >
                Certamen
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
