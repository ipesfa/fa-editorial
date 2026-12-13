import Link from "next/link"
import Image from "next/image"
import type { Libro } from "@/data/libros"

// "Nombre (coordinadora)" → { nombre: "Nombre", rol: "coordinadora" }
function separarRol(autor: string) {
  const m = autor.match(/^(.*?)\s*\(([^)]+)\)\s*$/)
  return m ? { nombre: m[1], rol: m[2] } : { nombre: autor, rol: null }
}

// En grande van los coordinadores (si los hay) o el autor; el resto se resume.
export function creditos(autores: string[]) {
  const separados = autores.map(separarRol)
  const coordinadores = separados.filter((a) => a.rol)
  const principales = coordinadores.length > 0 ? coordinadores : separados.slice(0, 2)
  const nombres = principales.map((a) => a.nombre)
  const texto = nombres.length > 1 ? `${nombres.slice(0, -1).join(", ")} y ${nombres.at(-1)}` : nombres[0]
  return { principales: texto, restantes: autores.length - principales.length }
}

// Tira de tapas de borde a borde, todas teñidas del mismo dorado (ver
// .tapa-tenida en globals.css); al pasar el mouse recuperan su color.
// Debajo de cada tapa, el autor principal. Si una fila no se completa (por
// ejemplo, una colección con 1 o 3 libros), las tapas quedan centradas.
// Se usa en la portada y en cada colección.
// Con tenidas={false} las tapas se muestran con sus colores originales.
export function TapasLibros({ libros, tenidas = true }: { libros: Libro[]; tenidas?: boolean }) {
  const ordenados = [...libros].sort((a, b) => {
    if (b.anio !== a.anio) return b.anio - a.anio
    return Number.parseInt(b.id, 10) - Number.parseInt(a.id, 10)
  })

  return (
    <ul className="flex flex-wrap justify-center">
      {ordenados.map((libro) => {
        const { principales, restantes } = creditos(libro.autores)
        return (
          <li key={libro.id} className="w-1/2 md:w-1/4">
            <Link
              href={`/libro/${libro.id}`}
              className="group block p-0! focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-black"
            >
              <div className={`relative aspect-[707/1000] overflow-hidden ${tenidas ? "bg-[#E6D690]" : "bg-gray-100"}`}>
                <Image
                  src={libro.portada}
                  alt={`Tapa de ${libro.titulo}`}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className={`object-cover ${tenidas ? "tapa-tenida" : ""}`}
                />
                {tenidas && <div aria-hidden className="tapa-tinte absolute inset-0 bg-[#E6D690] mix-blend-multiply" />}
              </div>
              <div className="px-4 pt-4 pb-2 sm:px-6 sm:pt-6 lg:px-8">
                <p className="text-lg sm:text-xl lg:text-2xl font-light leading-snug tracking-tight text-black">
                  {principales}
                </p>
                {restantes > 0 && (
                  <p className="mt-1 text-sm sm:text-base text-gray-500">
                    y {restantes} {restantes === 1 ? "autor" : "autores"} más
                  </p>
                )}
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
