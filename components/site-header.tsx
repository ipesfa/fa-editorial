"use client"

import Link from "next/link"
import { FaLogo } from "@/components/fa-logo"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { List, X, MagnifyingGlass } from "@phosphor-icons/react"

const menuItems = [
  { name: "Inicio", href: "/" },
  { name: "Quienes somos", href: "/quienes-somos" },
  { name: "Catálogo", href: "/catalogo" },
  { name: "Colecciones", href: "/colecciones" },
  { name: "Envío de proyectos", href: "/envio-proyectos" },
  { name: "Certamen", href: "/certamen-julio-mochi-leite" },
]

// "oscuro": header negro del sitio. "claro": header dorado de la ficha del libro.
const estilos = {
  oscuro: {
    header: "bg-black border-gray-800",
    logo: "text-white",
    marca: "text-[#E6D690]",
    link: "text-gray-300 hover:text-[#E6D690]",
    linkActivo: "text-[#E6D690]",
    icono: "text-gray-300 hover:text-[#E6D690]",
    menuMovil: "border-gray-800 bg-black/95",
    linkMovil: "text-gray-300 hover:text-[#E6D690] hover:bg-gray-800/50",
    linkMovilActivo: "text-[#E6D690] bg-gray-800/50",
  },
  claro: {
    header: "bg-[#E6D690] border-[#D4C078]",
    logo: "text-black",
    marca: "text-black",
    link: "text-black/80 hover:text-white",
    linkActivo: "text-black underline underline-offset-8 decoration-black/40",
    icono: "text-black hover:text-white",
    menuMovil: "border-[#D4C078] bg-[#E6D690]",
    linkMovil: "text-black/80 hover:text-black hover:bg-[#D4C078]/50",
    linkMovilActivo: "text-black bg-[#D4C078]/50",
  },
}

interface SiteHeaderProps {
  variante?: keyof typeof estilos
}

export function SiteHeader({ variante = "oscuro" }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const e = estilos[variante]

  // Las fichas de libros (/libro/...) marcan "Catálogo" como página actual
  const esActivo = (href: string) => {
    if (href === "/") return pathname === "/"
    if (href === "/catalogo" && pathname.startsWith("/libro/")) return true
    // "Certamen" apunta a la edición vigente, pero queda marcado también en las anteriores
    if (href.startsWith("/certamen-") && pathname.startsWith("/certamen-")) return true
    return pathname.startsWith(href)
  }

  // Cerrar el menú móvil con la tecla Escape
  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setIsMenuOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  return (
    <header className={`sticky top-0 z-50 w-full border-b backdrop-blur-sm ${e.header}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Logo y marca */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3" aria-label="FA Editorial, ir al inicio">
            <FaLogo soloA titulo="" className={`h-5 sm:h-6 md:h-7 w-auto ${e.logo}`} />
            <span className={`font-light text-base sm:text-lg md:text-xl tracking-wide ${e.marca}`}>EDITORIAL</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8" aria-label="Menú principal">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={esActivo(item.href) ? "page" : undefined}
                className={`transition-colors duration-200 text-sm font-medium tracking-wide ${
                  esActivo(item.href) ? e.linkActivo : e.link
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-3 sm:space-x-4 lg:hidden">
            {/* Botón de búsqueda para móvil */}
            <Link
              href="/catalogo#buscar"
              className={`transition-colors duration-200 p-2 ${e.icono}`}
              aria-label="Buscar en el catálogo"
            >
              <MagnifyingGlass className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </Link>

            {/* Botón de menú hamburguesa */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`transition-colors duration-200 p-2 ${e.icono}`}
              aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMenuOpen}
              aria-controls="menu-movil"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              ) : (
                <List className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div id="menu-movil" className={`lg:hidden border-t backdrop-blur-sm ${e.menuMovil}`}>
            <nav className="px-4 py-4 space-y-1" aria-label="Menú principal">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={esActivo(item.href) ? "page" : undefined}
                  className={`block transition-all duration-200 text-base font-medium tracking-wide py-3 px-3 rounded-lg ${
                    esActivo(item.href) ? e.linkMovilActivo : e.linkMovil
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
