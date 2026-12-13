import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ShareButton } from "@/components/share-button"
import { Seccion } from "@/components/seccion"
import type { Metadata } from "next"
import { libros, type Libro } from "@/data/libros"
import { colecciones } from "@/data/colecciones"
import { SITE_NAME, SITE_URL, resumir, tamanoArchivo } from "@/lib/site"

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

  const autores = libro.autores.map((autor) => {
    const m = autor.match(/^(.*?)\s*\(([^)]+)\)\s*$/)
    return m ? { nombre: m[1], rol: m[2] } : { nombre: autor, rol: null }
  })
  const parrafos = libro.resumen.split(/\n+/).map((p) => p.trim()).filter(Boolean)
  const slugColeccion = colecciones.find((c) => c.nombre === libro.coleccion)?.slug
  const descargas = libro.openAccess ? (libro.formatos ?? []) : []

  const fichaTecnica = [
    { rotulo: "Autores", valor: libro.autores.join(", ") },
    libro.coleccion && { rotulo: "Colección", valor: libro.coleccion },
    { rotulo: "Año", valor: String(libro.anio) },
    { rotulo: "Idioma", valor: "Español" },
    libro.paginas && { rotulo: "Páginas", valor: String(libro.paginas) },
    libro.isbn && { rotulo: "ISBN", valor: libro.isbn },
    libro.doi && { rotulo: "DOI", valor: libro.doi },
    libro.tematicas.length > 0 && { rotulo: "Temáticas", valor: libro.tematicas.join(", ") },
    libro.openAccess && { rotulo: "Acceso", valor: "Abierto y gratuito" },
  ].filter(Boolean) as { rotulo: string; valor: string }[]

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        // "<" escapado para que el texto del resumen no pueda cerrar la etiqueta <script>
        dangerouslySetInnerHTML={{ __html: JSON.stringify(libroJsonLd(libro)).replace(/</g, "\\u003c") }}
      />
      <SiteHeader variante="claro" />

      <main id="contenido" tabIndex={-1}>
        {/* Apertura sobre dorado: tapa, título, autores, datos y acciones */}
        <div className="bg-[#E6D690]">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 lg:pb-24">
              <Link
                href="/catalogo"
                className="p-0! inline-block mb-8 sm:mb-12 text-sm sm:text-base text-black/70 underline decoration-black/30 underline-offset-4 hover:text-black hover:decoration-black"
              >
                Volver al catálogo
              </Link>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
                <div className="md:col-span-5 lg:col-span-4">
                  <div className="relative aspect-[707/1000] w-full max-w-sm mx-auto md:max-w-none bg-white outline-1 outline-black/10">
                    <Image
                      src={libro.portada || "/placeholder.svg"}
                      alt={`Tapa de ${libro.titulo}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 384px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>

                <div className="md:col-span-7 lg:col-span-8">
                  <h1 className="text-3xl! sm:text-4xl! lg:text-5xl! xl:text-6xl! font-light leading-[1.1] tracking-tight text-black mb-6 sm:mb-8">
                    {libro.titulo}
                  </h1>

                  <p className="text-lg sm:text-xl leading-relaxed text-black">
                    {autores.map((autor, i) => (
                      <span key={autor.nombre}>
                        {i > 0 && ", "}
                        <span className="whitespace-nowrap">{autor.nombre}</span>
                        {autor.rol && <span className="text-black/60"> ({autor.rol})</span>}
                      </span>
                    ))}
                  </p>

                  <div className="mt-5 sm:mt-6 flex flex-wrap gap-x-6 gap-y-1 text-base sm:text-lg text-black/70">
                    {libro.coleccion &&
                      (slugColeccion ? (
                        <Link
                          href={`/colecciones/${slugColeccion}`}
                          className="p-0! underline decoration-black/30 underline-offset-4 hover:text-black hover:decoration-black"
                        >
                          {libro.coleccion}
                        </Link>
                      ) : (
                        <span>{libro.coleccion}</span>
                      ))}
                    <span>{libro.anio}</span>
                    {libro.paginas && <span>{libro.paginas} páginas</span>}
                    {libro.openAccess && <span>Acceso abierto</span>}
                  </div>

                  <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                    {descargas.map((formato) => (
                      <a
                        key={formato.tipo}
                        href={formato.url}
                        className="inline-block text-center bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                      >
                        Descargar {formato.tipo}
                        {formato.size && <span className="text-white/60"> ({tamanoArchivo(formato.size)})</span>}
                      </a>
                    ))}
                    <ShareButton
                      url={`${SITE_URL}/libro/${libro.id}`}
                      title={libro.titulo}
                      text={`${libro.titulo} — ${SITE_NAME}`}
                      className="p-0! px-8! py-4! text-center border border-black text-black text-base sm:text-lg transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* El primer párrafo funciona como entrada (más grande y fino); el resto,
            en tamaño normal con más aire entre renglones y párrafos. */}
        <Seccion titulo="Descripción">
          <div className="space-y-6 sm:space-y-7">
            {parrafos.map((parrafo, i) =>
              i === 0 ? (
                <p key={i} className="text-lg sm:text-xl lg:text-2xl font-light leading-normal text-black">
                  {parrafo}
                </p>
              ) : (
                <p key={i} className="leading-[1.85] text-gray-600">
                  {parrafo}
                </p>
              ),
            )}
          </div>
        </Seccion>

        <Seccion titulo="Ficha técnica">
          <dl className="divide-y divide-black/10 border-y border-black/10 text-left [hyphens:manual]">
            {fichaTecnica.map((dato) => (
              <div key={dato.rotulo} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-1 sm:gap-8 py-3 sm:py-4">
                <dt className="text-black">{dato.rotulo}</dt>
                <dd>{dato.valor}</dd>
              </div>
            ))}
          </dl>
        </Seccion>
      </main>
      <SiteFooter />
    </div>
  )
}
