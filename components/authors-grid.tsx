import { libros } from "@/data/libros"
import { TapasLibros } from "@/components/tapas-libros"

// Sección "Autores" de la portada: todas las tapas del catálogo con su autor.
export function AuthorsGrid() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight mb-8 sm:mb-12 lg:mb-16">
            Autores
          </h2>
        </div>
      </div>
      <TapasLibros libros={libros} />
    </section>
  )
}
