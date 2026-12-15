import { libros } from "@/data/libros"
import { TapaLibro, ordenarPorNovedad } from "@/components/tapas-libros"
import { CarruselTapas } from "@/components/carrusel-tapas"

// Sección "Autores" de la portada: todas las tapas del catálogo con su autor,
// en una fila que se desliza hacia el costado. En el celular se ven dos tapas
// y se asoma la siguiente; en la computadora, cuatro y un poco de la quinta.
export function AuthorsGrid() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 xl:py-32">
      <CarruselTapas titulo="Autores">
        {ordenarPorNovedad(libros).map((libro) => (
          <li key={libro.id} className="shrink-0 snap-start w-[42%] sm:w-[30%] md:w-[23%]">
            <TapaLibro libro={libro} sizes="(min-width: 768px) 23vw, (min-width: 640px) 30vw, 42vw" />
          </li>
        ))}
      </CarruselTapas>
    </section>
  )
}
