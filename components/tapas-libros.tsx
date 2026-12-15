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

// Más nuevos primero (año y, dentro del año, número de libro).
export function ordenarPorNovedad(libros: Libro[]) {
  return [...libros].sort((a, b) => {
    if (b.anio !== a.anio) return b.anio - a.anio
    return Number.parseInt(b.id, 10) - Number.parseInt(a.id, 10)
  })
}

// Una tapa con el autor principal debajo. Teñida del mismo dorado (ver
// .tapa-tenida en globals.css); al pasar el mouse recupera su color.
// Con tenidas={false} se muestra con sus colores originales.
export function TapaLibro({ libro, tenidas = true, sizes }: { libro: Libro; tenidas?: boolean; sizes: string }) {
  const { principales, restantes } = creditos(libro.autores)
  return (
    <Link
      href={`/libro/${libro.id}`}
      className="group block p-0! focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-black"
    >
      <div className={`relative aspect-[707/1000] overflow-hidden ${tenidas ? "bg-[#E6D690]" : "bg-gray-100"}`}>
        <Image
          src={libro.portada}
          alt={`Tapa de ${libro.titulo}`}
          fill
          sizes={sizes}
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
  )
}

// Tira de tapas de borde a borde que se acomoda en filas. Si una fila no se
// completa (por ejemplo, una colección con 1 o 3 libros), las tapas quedan
// centradas. Se usa en cada colección; la portada usa el carrusel
// (components/carrusel-tapas.tsx).
export function TapasLibros({ libros, tenidas = true }: { libros: Libro[]; tenidas?: boolean }) {
  return (
    <ul className="flex flex-wrap justify-center">
      {ordenarPorNovedad(libros).map((libro) => (
        <li key={libro.id} className="w-1/2 md:w-1/4">
          <TapaLibro libro={libro} tenidas={tenidas} sizes="(min-width: 768px) 25vw, 50vw" />
        </li>
      ))}
    </ul>
  )
}
