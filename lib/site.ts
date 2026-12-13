import type { Metadata } from "next"

/** URL pública del sitio (subdominio del IPES). Se puede sobrescribir con NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://faeditorial.ipesfa-ushuaia.edu.ar").replace(/\/$/, "")
export const SITE_NAME = "FA Editorial"
export const SITE_DESCRIPTION =
  "FA Editorial visibiliza y jerarquiza la producción cultural del Instituto Florentino Ameghino (Ushuaia, Tierra del Fuego), con publicaciones digitales gratuitas y de acceso abierto."

interface PageMetadataOptions {
  title: string
  description: string
  /** Ruta relativa de la página, ej. "/catalogo". Se usa como URL canónica. */
  path: string
}

/** Metadata estándar de una página: título, descripción, URL canónica y vista previa para compartir. */
export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  }
}

/** Recorta un texto a ~maxLength caracteres sin cortar palabras, para usar como meta description. */
export function resumir(texto: string, maxLength = 160): string {
  const primerParrafo = texto.split("\n")[0].trim()
  if (primerParrafo.length <= maxLength) return primerParrafo
  const recorte = primerParrafo.slice(0, maxLength)
  return recorte.slice(0, recorte.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…"
}

/** Tamaño de archivo para mostrar: "4.9MB" → "4,9 MB" */
export function tamanoArchivo(size?: string): string | undefined {
  return size?.replace(/(\d)\.(\d)/, "$1,$2").replace(/\s*MB$/i, " MB")
}
