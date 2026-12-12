import type React from "react"
import { pageMetadata } from "@/lib/site"

// La página del catálogo es un componente de cliente (filtros interactivos),
// por eso la metadata se define en este layout.
export const metadata = pageMetadata({
  title: "Catálogo",
  description:
    "Catálogo completo de FA Editorial: libros de acceso abierto para descargar gratis en PDF. Buscá por título, autor, colección o año.",
  path: "/catalogo",
})

export default function CatalogoLayout({ children }: { children: React.ReactNode }) {
  return children
}
