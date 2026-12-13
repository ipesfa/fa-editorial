import Link from "next/link"
import { colecciones } from "@/data/colecciones"
import { FranjaCentro } from "@/components/franja-centro"

// Primera oración de la descripción, sin la fórmula "El objetivo es…".
function bajada(descripcion: string) {
  const primera = descripcion.split(/(?<=\.)\s/)[0].trim()
  const sinFormula = primera.replace(/^El objetivo es\s+/i, "")
  return sinFormula.charAt(0).toUpperCase() + sinFormula.slice(1)
}

// Las colecciones como franjas apiladas de borde a borde. En pantallas con
// mouse, al pasar por una franja (o enfocarla con teclado) se pinta de dorado
// y se abre mostrando una frase de la colección. En el celular se ven solo los
// nombres, y la franja que se queda en el centro de la pantalla se pinta de
// dorado (<FranjaCentro />); al tocar se entra a la colección.
export function CollectionsTiles() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight mb-8 sm:mb-12 lg:mb-16">
            Colecciones
          </h2>
        </div>
      </div>

      <FranjaCentro />
      <ul className="border-t border-black/15">
        {colecciones.map((coleccion) => (
          <li key={coleccion.id} className="franja-centro border-b border-black/15">
            <Link
              href={`/colecciones/${coleccion.slug}`}
              className="group block p-0! transition-colors duration-300 hover:bg-[#E6D690] focus-visible:bg-[#E6D690] focus-visible:outline-none motion-reduce:transition-none"
            >
              <div className="container mx-auto px-4 sm:px-6">
                <div className="max-w-7xl mx-auto py-5 sm:py-6 lg:py-8">
                  <h3 className="text-2xl! sm:text-3xl! md:text-4xl! lg:text-5xl! font-light leading-tight tracking-tight text-black">
                    {coleccion.nombre}
                  </h3>
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none">
                    <div className="overflow-hidden">
                      <p className="pt-3 lg:pt-4 text-base lg:text-lg leading-relaxed text-black/75">
                        {bajada(coleccion.descripcion)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto mt-8 sm:mt-12">
          <Link
            href="/colecciones"
            className="inline-block p-0! py-2! text-base sm:text-lg text-gray-700 underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-[#D4C078]"
          >
            Conocer las colecciones
          </Link>
        </div>
      </div>
    </section>
  )
}
