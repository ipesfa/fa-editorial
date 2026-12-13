import { pageMetadata } from "@/lib/site"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { colecciones } from "@/data/colecciones"
import { libros } from "@/data/libros"
import { FranjaCentro } from "@/components/franja-centro"

// Autores únicos del catálogo publicado, sin el rol entre paréntesis (ej. "(coordinador)")
const totalAutores = new Set(
  libros.flatMap((libro) =>
    libro.autores.map((autor) => autor.replace(/\s*\(.*?\)\s*/g, "").trim().toLowerCase())
  )
).size

export const metadata = pageMetadata({
  title: "Colecciones",
  description: `Las ${colecciones.length} colecciones de FA Editorial: ${colecciones.map((c) => c.nombre).join(", ")}.`,
  path: "/colecciones",
})

const cifras = [
  { valor: `${colecciones.length}`, rotulo: "colecciones" },
  { valor: `${libros.length}+`, rotulo: "publicaciones" },
  { valor: `${totalAutores}+`, rotulo: "autores" },
]

export default function ColeccionesPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Apertura */}
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16 lg:pb-24">
            <h1 className="text-4xl! sm:text-5xl! md:text-6xl! lg:text-7xl! font-light tracking-tight text-black mb-8 sm:mb-12">
              Colecciones
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-snug text-gray-800 texto-justificado">
              Explorá nuestras colecciones especializadas que abarcan diferentes áreas del conocimiento y la investigación académica.
            </p>
          </div>
        </div>

        {/* Una franja por colección: nombre a la izquierda, descripción a la derecha.
            Toda la franja es clickeable y se pinta de dorado al pasar el mouse
            (en el celular, al quedarse en el centro de la pantalla). */}
        <FranjaCentro />
        <ul className="border-t border-black/15">
          {colecciones.map((coleccion) => (
            <li
              key={coleccion.id}
              className="franja-centro group relative border-b border-black/15 transition-colors duration-300 hover:bg-[#E6D690] has-[a:focus-visible]:bg-[#E6D690] motion-reduce:transition-none"
            >
              <div className="container mx-auto px-4 sm:px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 py-10 sm:py-12 lg:py-16">
                  <h2 className="lg:col-span-5 text-3xl! sm:text-4xl! lg:text-5xl! font-light leading-tight tracking-tight text-black">
                    <Link
                      href={`/colecciones/${coleccion.slug}`}
                      className="p-0! focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
                    >
                      {coleccion.nombre}
                    </Link>
                  </h2>
                  <p className="lg:col-span-7 text-base sm:text-lg leading-relaxed text-gray-700 group-hover:text-black/80 texto-justificado">
                    {coleccion.descripcion}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Cifras reales del catálogo */}
        <div className="container mx-auto px-4 sm:px-6">
          <dl className="max-w-7xl mx-auto grid grid-cols-3 gap-4 text-center py-12 sm:py-16 lg:py-24">
            {cifras.map((cifra) => (
              <div key={cifra.rotulo}>
                <dt className="sr-only">{cifra.rotulo}</dt>
                <dd>
                  <span className="block text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-black">{cifra.valor}</span>
                  <span className="block mt-1 text-sm sm:text-lg text-gray-600" aria-hidden>
                    {cifra.rotulo}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Invitación a publicar: fondo blanco, el dorado queda para las franjas al pasar el mouse */}
        <section className="border-t border-black/15">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto py-14 sm:py-20 lg:py-28">
              <h2 className="text-3xl! sm:text-4xl! md:text-5xl! lg:text-6xl! font-light leading-[1.15] tracking-tight text-black mb-6 sm:mb-8">
                ¿Interesado en publicar?
              </h2>
              <p className="text-lg sm:text-xl leading-relaxed text-gray-700 texto-justificado mb-8 sm:mb-10">
                Si tenés un proyecto de investigación o publicación que se alinee con alguna de nuestras colecciones,
                te invitamos a conocer nuestro proceso de envío de proyectos.
              </p>
              <Link
                href="/envio-proyectos"
                className="inline-block bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                Enviar proyecto
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
