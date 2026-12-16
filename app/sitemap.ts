import type { MetadataRoute } from "next"
import { libros } from "@/data/libros"
import { colecciones } from "@/data/colecciones"
import { SITE_URL } from "@/lib/site"

// Se genera solo a partir de los datos: al agregar o ocultar un libro, el sitemap se actualiza en el próximo deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = ["", "/catalogo", "/colecciones", "/quienes-somos", "/envio-proyectos", "/certamen-julio-mochi-leite", "/certamen-nini-bernardello"]

  return [
    ...paginas.map((path) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...libros.map((libro) => ({
      url: `${SITE_URL}/libro/${libro.id}`,
      changeFrequency: "yearly" as const,
      priority: 0.9,
      images: [`${SITE_URL}${libro.portada}`],
    })),
    ...colecciones.map((coleccion) => ({
      url: `${SITE_URL}/colecciones/${coleccion.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ]
}
