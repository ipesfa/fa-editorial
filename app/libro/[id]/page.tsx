import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ArrowLeft, DownloadSimple, ShareNetwork, BookOpen, CalendarBlank, Users } from "@phosphor-icons/react/dist/ssr"
import type { Metadata } from "next"
import { libros, type Libro } from "@/data/libros"
import { SITE_NAME, SITE_URL, resumir } from "@/lib/site"

interface BookPageProps {
  params: Promise<{
    id: string
  }>
}

// Todas las fichas se generan en el build; un id inexistente (o un libro oculto) da 404.
export function generateStaticParams() {
  return libros.map((libro) => ({ id: libro.id }))
}
export const dynamicParams = false

/** "Alfredo Léal (coordinador)" -> { nombre: "Alfredo Léal", esCoordinador: true } */
function parsearAutor(autor: string) {
  const rol = autor.match(/\(([^)]*)\)/)?.[1]?.toLowerCase() ?? ""
  return { nombre: autor.replace(/\s*\(.*?\)\s*/g, "").trim(), esCoordinador: rol.startsWith("coordinador") }
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { id } = await params
  const libro = libros.find((l) => l.id === id)
  if (!libro) return {}

  const path = `/libro/${libro.id}`
  const autores = libro.autores.map((a) => parsearAutor(a).nombre)
  const description = resumir(libro.resumen)
  const imagen = { url: libro.portada, alt: `Portada de ${libro.titulo}` }

  return {
    title: libro.titulo,
    description,
    authors: autores.map((name) => ({ name })),
    keywords: libro.tematicas,
    alternates: { canonical: path },
    openGraph: {
      type: "book",
      locale: "es_AR",
      siteName: SITE_NAME,
      url: path,
      title: libro.titulo,
      description,
      images: [imagen],
      isbn: libro.isbn,
      releaseDate: String(libro.anio),
      tags: libro.tematicas,
    },
    twitter: {
      card: "summary_large_image",
      title: libro.titulo,
      description,
      images: [imagen],
    },
  }
}

/** Datos estructurados schema.org/Book para buscadores. */
function libroJsonLd(libro: Libro) {
  const personas = libro.autores.map(parsearAutor)
  const aPersona = (p: { nombre: string }) => ({ "@type": "Person", name: p.nombre })
  const autores = personas.filter((p) => !p.esCoordinador).map(aPersona)
  const editores = personas.filter((p) => p.esCoordinador).map(aPersona)
  const url = `${SITE_URL}/libro/${libro.id}`

  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": url,
    url,
    name: libro.titulo,
    description: resumir(libro.resumen, 300),
    image: `${SITE_URL}${libro.portada}`,
    inLanguage: "es",
    datePublished: String(libro.anio),
    ...(autores.length > 0 && { author: autores }),
    ...(editores.length > 0 && { editor: editores }),
    ...(libro.isbn && { isbn: libro.isbn }),
    ...(libro.paginas && { numberOfPages: libro.paginas }),
    ...(libro.tematicas.length > 0 && { keywords: libro.tematicas.join(", ") }),
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    bookFormat: "https://schema.org/EBook",
    isAccessibleForFree: libro.openAccess ?? false,
  }
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params
  const libro = libros.find((l) => l.id === id)

  if (!libro) {
    notFound()
  }


  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E6D690' }}>
      <script
        type="application/ld+json"
        // "<" escapado para que el texto del resumen no pueda cerrar la etiqueta <script>
        dangerouslySetInnerHTML={{ __html: JSON.stringify(libroJsonLd(libro)).replace(/</g, "\\u003c") }}
      />
      <SiteHeader variante="claro" />

      <main id="contenido" tabIndex={-1} className="py-8 sm:py-12" style={{ backgroundColor: '#E6D690' }}>
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Breadcrumb */}
            <div className="mb-6 sm:mb-8">
              <Link
                href="/catalogo"
                className="inline-flex items-center text-black hover:text-white transition-colors duration-200 text-sm sm:text-base"
              >
                <ArrowLeft className="w-4 h-4 mr-2" weight="light" />
                Volver al catálogo
              </Link>
            </div>

            {/* Contenido principal - Diseño centrado como el ejemplo */}
            <div className="flex flex-col items-center space-y-6 sm:space-y-8">
              {/* Portada del libro - Sin efectos 3D */}
              <div className="w-64 sm:w-80 max-w-full">
                <div className="aspect-[707/1000] w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${libro.portada || "/placeholder.svg"}`}
                    alt={`Portada de ${libro.titulo}`}
                    width={320}
                    height={453}
                    className="w-full h-full object-contain bg-white"
                    priority
                  />
                </div>
              </div>

              {/* Título del libro */}
              <div className="text-center">
                <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight mb-4 sm:mb-6">
                  {libro.titulo}
                </h1>
              </div>

              {/* Autores */}
              <div className="max-w-2xl mx-auto text-center px-4">
                <p className="flex items-center justify-center gap-2 text-sm sm:text-base text-black/80">
                  <Users className="w-4 h-4 shrink-0 text-black/60" weight="light" />
                  <span>{libro.autores.join(", ")}</span>
                </p>
              </div>

              {/* Metadatos livianos */}
              <div className="flex flex-wrap justify-center gap-2 mb-6 sm:mb-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/20 px-3 py-1 text-xs sm:text-sm text-black/70">
                  <CalendarBlank className="w-3 h-3 sm:w-3.5 sm:h-3.5" weight="light" />
                  {libro.anio}
                </span>

                {libro.coleccion && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-black/20 px-3 py-1 text-xs sm:text-sm text-black/70">
                    <BookOpen className="w-3 h-3 sm:w-3.5 sm:h-3.5" weight="light" />
                    {libro.coleccion}
                  </span>
                )}

                {libro.openAccess && (
                  <span className="inline-flex items-center rounded-full bg-black/90 px-3 py-1 text-xs sm:text-sm font-medium text-[#E6D690]">
                    Acceso Abierto
                  </span>
                )}
              </div>

              {/* Resumen completo */}
              <div className="max-w-4xl mx-auto w-full">
                <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm">
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-black mb-4 sm:mb-6">Descripción</h2>
                  
                  {/* Metadatos en badges */}
                  <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-xs sm:text-sm">
                      {libro.anio}
                    </Badge>
                    <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-xs sm:text-sm">
                      Español
                    </Badge>
                    {libro.paginas && (
                      <Badge variant="secondary" className="bg-gray-100 text-gray-700 text-xs sm:text-sm">
                        {libro.paginas} páginas
                      </Badge>
                    )}
                  </div>

                  {/* Texto del resumen completo */}
                  <div className="mb-6 sm:mb-8">
                    <p className="text-black leading-relaxed text-base sm:text-lg text-justify">
                      {libro.resumen}
                    </p>
                  </div>

                  {/* Botones de acción */}
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 sm:pt-6 border-t border-gray-200">
                    {libro.openAccess && libro.formatos && (
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-2">
                        {libro.formatos.map((formato) => (
                          <Button
                            key={formato.tipo}
                            size="lg"
                            className={`border border-black transition-all duration-300 text-sm sm:text-base ${
                              formato.tipo === "EPUB" 
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                                : "bg-black hover:bg-white hover:text-black text-[#E6D690]"
                            }`}
                            disabled={formato.tipo === "EPUB"}
                            asChild={formato.tipo !== "EPUB"}
                          >
                            {formato.tipo === "EPUB" ? (
                              <div className="flex items-center">
                                <DownloadSimple className="w-4 h-4 mr-2" />
                                {formato.tipo} - {formato.size}
                              </div>
                            ) : (
                              <Link href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${formato.url}`}>
                                <DownloadSimple className="w-4 h-4 mr-2" />
                                Descargar {formato.tipo}
                                {formato.size && (
                                  <span className="ml-2 text-xs opacity-75">({formato.size})</span>
                                )}
                              </Link>
                            )}
                          </Button>
                        ))}
                      </div>
                    )}

                    <Button
                      variant="outline"
                      size="lg"
                      className="border-black text-black hover:bg-black hover:text-[#E6D690] transition-all duration-300 text-sm sm:text-base"
                    >
                      <ShareNetwork className="w-4 h-4 mr-2" />
                      Compartir
                    </Button>
                  </div>
                </div>
              </div>

              {/* Información adicional */}
              <div className="max-w-4xl mx-auto w-full">
                <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6">
                  <h3 className="font-medium text-black mb-3 sm:mb-4 text-sm sm:text-base">Información Técnica</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600">
                    {libro.isbn && (
                      <div>
                        <span className="font-medium">ISBN:</span> {libro.isbn}
                      </div>
                    )}
                    {libro.doi && (
                      <div>
                        <span className="font-medium">DOI:</span> {libro.doi}
                      </div>
                    )}
                    {libro.paginas && (
                      <div>
                        <span className="font-medium">Páginas:</span> {libro.paginas}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
