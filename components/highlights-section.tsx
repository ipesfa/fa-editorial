import Link from "next/link"
import Image from "next/image"
import { libros } from "@/data/libros"
import { colecciones } from "@/data/colecciones"
import { creditos } from "@/components/tapas-libros"
import { resumir, tamanoArchivo } from "@/lib/site"

// "Última edición" de la portada: el libro más reciente (por año y, ante
// empate, por id), con tapa, datos, comienzo del resumen y acciones.
export function HighlightsSection() {
  const libro = [...libros].sort((a, b) => {
    if (b.anio !== a.anio) return b.anio - a.anio
    return Number.parseInt(b.id, 10) - Number.parseInt(a.id, 10)
  })[0]

  if (!libro) return null

  const { principales, restantes } = creditos(libro.autores)
  const slugColeccion = colecciones.find((c) => c.nombre === libro.coleccion)?.slug
  const pdf = libro.openAccess ? (libro.formatos?.find((f) => f.tipo === "PDF") ?? libro.formatos?.[0]) : undefined

  return (
    <section className="bg-white pt-8 sm:pt-12 lg:pt-16 pb-12 sm:pb-16 lg:pb-20 xl:pb-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight mb-8 sm:mb-12 lg:mb-16">
            Última edición
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Tapa con hojas apiladas detrás; al pasar el mouse se levanta y se inclina */}
            <Link
              href={`/libro/${libro.id}`}
              tabIndex={-1}
              aria-hidden="true"
              className="p-0! block md:col-span-5 lg:col-span-4"
            >
              <div className="group relative w-full max-w-sm mx-auto md:max-w-none mb-4 sm:mb-8 mr-4 sm:mr-8">
                <div className="relative z-30 aspect-[707/1000] overflow-hidden rounded-lg border border-gray-200/50 bg-white shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-1 group-hover:shadow-2xl sm:group-hover:-translate-y-4 sm:group-hover:rotate-3 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0">
                  <Image
                    src={libro.portada}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 384px"
                    className="object-cover"
                    priority
                  />
                  {/* Brillo al pasar el mouse */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
                {/* Hojas apiladas */}
                <div className="absolute top-1 left-1 z-20 aspect-[707/1000] w-full rounded-lg border border-gray-100 bg-gray-100/80 transition-all duration-500 group-hover:top-2 group-hover:left-2 group-hover:rotate-1 sm:top-2 sm:left-2 sm:group-hover:top-4 sm:group-hover:left-4 motion-reduce:transition-none" />
                <div className="absolute top-2 left-2 z-10 aspect-[707/1000] w-full rounded-lg border border-gray-200 bg-gray-200/60 transition-all duration-500 group-hover:top-4 group-hover:left-4 group-hover:-rotate-1 sm:top-4 sm:left-4 sm:group-hover:top-8 sm:group-hover:left-8 motion-reduce:transition-none" />
              </div>
            </Link>

            {/* Datos */}
            <div className="md:col-span-7 lg:col-span-8">
              <h3 className="text-3xl! sm:text-4xl! lg:text-5xl! font-light leading-[1.1] tracking-tight text-black">
                <Link
                  href={`/libro/${libro.id}`}
                  className="p-0! underline decoration-transparent decoration-2 underline-offset-[6px] hover:decoration-[#D4C078] focus-visible:decoration-[#D4C078] focus-visible:outline-none"
                >
                  {libro.titulo}
                </Link>
              </h3>

              <p className="mt-5 sm:mt-6 text-lg sm:text-xl text-black">{principales}</p>
              {restantes > 0 && (
                <p className="text-base text-gray-500">
                  y {restantes} {restantes === 1 ? "autor" : "autores"} más
                </p>
              )}

              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base sm:text-lg text-gray-600">
                {libro.coleccion &&
                  (slugColeccion ? (
                    <Link
                      href={`/colecciones/${slugColeccion}`}
                      className="p-0! underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-[#D4C078]"
                    >
                      {libro.coleccion}
                    </Link>
                  ) : (
                    <span>{libro.coleccion}</span>
                  ))}
                <span>{libro.anio}</span>
                {libro.paginas && <span>{libro.paginas} páginas</span>}
              </div>

              <p className="mt-6 sm:mt-8 text-base sm:text-lg leading-relaxed text-gray-700 texto-justificado">
                {resumir(libro.resumen, 420)}
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  href={`/libro/${libro.id}`}
                  className="inline-block text-center bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  Ver ficha<span className="sr-only"> de {libro.titulo}</span>
                </Link>
                {pdf && (
                  <a
                    href={pdf.url}
                    className="inline-block text-center border border-black text-black px-8! py-4! text-base sm:text-lg transition-colors hover:bg-[#E6D690] active:bg-[#E6D690] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                  >
                    Descargar {pdf.tipo}
                    <span className="sr-only"> de {libro.titulo}</span>
                    {pdf.size && <span className="text-black/60"> ({tamanoArchivo(pdf.size)})</span>}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
