import { notFound } from "next/navigation"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { TapasLibros } from "@/components/tapas-libros"
import { colecciones } from "@/data/colecciones"
import { libros } from "@/data/libros"
import { pageMetadata, resumir } from "@/lib/site"

interface CollectionPageProps {
  params: Promise<{
    slug: string
  }>
}

// Todas las colecciones se generan en el build; un slug inexistente da 404.
export function generateStaticParams() {
  return colecciones.map((coleccion) => ({ slug: coleccion.slug }))
}
export const dynamicParams = false

export async function generateMetadata({ params }: CollectionPageProps) {
  const { slug } = await params
  const coleccion = colecciones.find((c) => c.slug === slug)
  if (!coleccion) return {}

  return pageMetadata({
    title: `Colección ${coleccion.nombre}`,
    description: resumir(coleccion.descripcion),
    path: `/colecciones/${coleccion.slug}`,
  })
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params
  const coleccion = colecciones.find((c) => c.slug === slug)

  if (!coleccion) {
    notFound()
  }

  const librosDeColeccion = libros.filter((libro) => libro.coleccion === coleccion.nombre)

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Apertura */}
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto pt-10 sm:pt-14 lg:pt-20 pb-12 sm:pb-16 lg:pb-24">
            <Link
              href="/colecciones"
              className="p-0! inline-block mb-6 sm:mb-10 text-sm sm:text-base text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-[#D4C078]"
            >
              Todas las colecciones
            </Link>
            <h1 className="text-4xl! sm:text-5xl! md:text-6xl! lg:text-7xl! font-light leading-[1.05] tracking-tight text-black mb-8 sm:mb-12">
              {coleccion.nombre}
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl font-light leading-relaxed text-gray-800 texto-justificado">
              {coleccion.descripcion}
            </p>
          </div>
        </div>

        {/* Publicaciones */}
        <section className="border-t border-black/15 pt-10 sm:pt-14 lg:pt-20 pb-12 sm:pb-16 lg:pb-24">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl! sm:text-3xl! lg:text-4xl! font-light tracking-tight text-black mb-8 sm:mb-12">
                Publicaciones de la colección
              </h2>
            </div>
          </div>

          {librosDeColeccion.length > 0 ? (
            <TapasLibros libros={librosDeColeccion} tenidas={false} />
          ) : (
            <div className="container mx-auto px-4 sm:px-6">
              <div className="max-w-7xl mx-auto">
                <p className="text-xl sm:text-2xl font-light text-black mb-3">Próximamente</p>
                <p className="text-base sm:text-lg leading-relaxed text-gray-700">
                  Estamos trabajando en nuevas publicaciones para esta colección. Muy pronto tendremos contenido disponible.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Invitación a publicar: fondo blanco, el dorado queda para las franjas al pasar el mouse */}
        <section className="border-t border-black/15">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto py-14 sm:py-20 lg:py-28">
              <h2 className="text-3xl! sm:text-4xl! md:text-5xl! lg:text-6xl! font-light leading-[1.15] tracking-tight text-black mb-6 sm:mb-8">
                ¿Te interesa esta colección?
              </h2>
              <p className="text-lg sm:text-xl leading-relaxed text-gray-700 texto-justificado mb-8 sm:mb-10">
                Si tenés un proyecto de investigación o publicación que se alinee con &ldquo;{coleccion.nombre}&rdquo;,
                te invitamos a enviar tu propuesta. Nuestro equipo editorial está siempre buscando nuevas voces y perspectivas.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
                <Link
                  href="/envio-proyectos"
                  className="inline-block self-start bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  Enviar proyecto
                </Link>
                <Link
                  href="/colecciones"
                  className="p-0! self-start text-base sm:text-lg text-gray-700 underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-[#D4C078]"
                >
                  Ver otras colecciones
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
