"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { creditos } from "@/components/tapas-libros";
import { libros } from "@/data/libros";
import { colecciones } from "@/data/colecciones";
import { resumir, tamanoArchivo } from "@/lib/site";

// Más nuevos primero (por año y, ante empate, por id)
const ordenados = [...libros].sort((a, b) => {
  if (b.anio !== a.anio) return b.anio - a.anio;
  return Number.parseInt(b.id, 10) - Number.parseInt(a.id, 10);
});

// Para buscar sin importar tildes ni mayúsculas: "Léal" → "leal"
const normalizar = (texto: string) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// Solo se ofrecen como filtro las colecciones que tienen libros, y los años con publicaciones
const coleccionesConLibros = colecciones.filter((c) => libros.some((l) => l.coleccion === c.nombre));
const anios = [...new Set(libros.map((l) => l.anio))].sort((a, b) => b - a);

// Opción de filtro: palabra clickeable; la elegida queda en negro con subrayado dorado
function Opcion({ activa, onClick, children }: { activa: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={activa}
      onClick={onClick}
      className={`p-0! py-2! sm:py-1! min-h-0! text-base sm:text-lg underline-offset-[6px] decoration-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black ${
        activa ? "text-black underline decoration-[#D4C078]" : "text-gray-500 hover:text-black"
      }`}
    >
      {children}
    </button>
  );
}

export default function CatalogoPage() {
  const [busqueda, setBusqueda] = useState("");
  const [coleccion, setColeccion] = useState<string>("all");
  const [anio, setAnio] = useState<string>("all");

  // Al llegar desde el botón de búsqueda del header (/catalogo#buscar), poner el foco en el buscador
  useEffect(() => {
    if (window.location.hash === "#buscar") {
      document.getElementById("buscar")?.focus();
    }
  }, []);

  const resultados = useMemo(() => {
    const termino = normalizar(busqueda.trim());
    return ordenados.filter((libro) => {
      const coincideBusqueda =
        normalizar(libro.titulo).includes(termino) ||
        libro.autores.some((autor) => normalizar(autor).includes(termino)) ||
        libro.tematicas.some((tematica) => normalizar(tematica).includes(termino));
      const coincideColeccion = coleccion === "all" || libro.coleccion === coleccion;
      const coincideAnio = anio === "all" || libro.anio.toString() === anio;
      return coincideBusqueda && coincideColeccion && coincideAnio;
    });
  }, [busqueda, coleccion, anio]);

  const hayFiltros = busqueda !== "" || coleccion !== "all" || anio !== "all";
  const limpiar = () => {
    setBusqueda("");
    setColeccion("all");
    setAnio("all");
  };

  return (
    <>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="min-h-screen bg-white">
        {/* Apertura y buscador sobre franja dorada */}
        <div className="bg-[#E6D690]">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto pt-12 sm:pt-16 lg:pt-24 pb-10 sm:pb-14 lg:pb-16">
              <h1 className="text-4xl! sm:text-5xl! md:text-6xl! lg:text-7xl! font-light tracking-tight text-black mb-8 sm:mb-12">
                Catálogo de publicaciones
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-snug text-black/85 texto-justificado mb-10 sm:mb-14">
                Descubrí nuestra colección completa de publicaciones académicas y culturales. Filtrá por colección o año y encontrá el contenido que buscás.
              </p>

              <div role="search" className="relative">
                <label htmlFor="buscar" className="sr-only">
                  Buscar libros por título, autor o tema
                </label>
                <MagnifyingGlass
                  aria-hidden="true"
                  weight="light"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 text-black/70"
                />
                <input
                  id="buscar"
                  type="search"
                  placeholder="Buscá por título, autor o tema"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  className="w-full bg-transparent border-0 border-b-2 border-black rounded-none! pl-10! sm:pl-14! pr-0! py-3! text-xl! sm:text-2xl! lg:text-3xl! font-light text-black placeholder:text-black/50 focus:outline-none focus-visible:border-b-4"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Filtros y cantidad de resultados */}
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 py-8 sm:py-10">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-12">
              {coleccionesConLibros.length > 1 && (
                <div role="group" aria-label="Filtrar por colección">
                  <p className="text-sm text-gray-500">Colección</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-0">
                    <Opcion activa={coleccion === "all"} onClick={() => setColeccion("all")}>
                      Todas
                    </Opcion>
                    {coleccionesConLibros.map((c) => (
                      <Opcion key={c.id} activa={coleccion === c.nombre} onClick={() => setColeccion(c.nombre)}>
                        {c.nombre}
                      </Opcion>
                    ))}
                  </div>
                </div>
              )}
              {anios.length > 1 && (
                <div role="group" aria-label="Filtrar por año">
                  <p className="text-sm text-gray-500">Año</p>
                  <div className="flex flex-wrap gap-x-6 gap-y-0">
                    <Opcion activa={anio === "all"} onClick={() => setAnio("all")}>
                      Todos
                    </Opcion>
                    {anios.map((a) => (
                      <Opcion key={a} activa={anio === a.toString()} onClick={() => setAnio(a.toString())}>
                        {a}
                      </Opcion>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-baseline gap-6">
              {/* Anuncia la cantidad de resultados a lectores de pantalla al filtrar */}
              <p className="text-base sm:text-lg text-black" aria-live="polite">
                {resultados.length === 1 ? "1 publicación" : `${resultados.length} publicaciones`}
              </p>
              {hayFiltros && (
                <button
                  type="button"
                  onClick={limpiar}
                  className="p-0! min-h-0! text-base sm:text-lg text-gray-600 underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-[#D4C078] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Fichas */}
        {resultados.length === 0 ? (
          <div className="border-t border-black/15">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="max-w-7xl mx-auto py-16 sm:py-24">
                <p className="text-2xl sm:text-3xl font-light text-black mb-3">No se encontraron resultados</p>
                <p className="text-base sm:text-lg text-gray-600">Intentá ajustar los filtros o los términos de búsqueda.</p>
              </div>
            </div>
          </div>
        ) : (
          <ul className="border-t border-black/15 mb-12 sm:mb-16 lg:mb-24">
            {resultados.map((libro) => {
              const { principales, restantes } = creditos(libro.autores);
              const pdf = libro.formatos?.find((f) => f.tipo === "PDF") ?? libro.formatos?.[0];
              const slugColeccion = colecciones.find((c) => c.nombre === libro.coleccion)?.slug;
              return (
                <li key={libro.id} className="border-b border-black/15">
                  <div className="container mx-auto px-4 sm:px-6">
                    <article className="max-w-7xl mx-auto grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr] lg:grid-cols-[12rem_1fr] gap-x-5 sm:gap-x-8 lg:gap-x-12 gap-y-5 py-8 sm:py-10 lg:py-12">
                      {/* Tapa */}
                      <Link
                        href={`/libro/${libro.id}`}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="p-0! block sm:row-span-2 self-start"
                      >
                        <div className="relative aspect-[707/1000] bg-gray-100 outline-1 outline-black/10">
                          <Image
                            src={libro.portada || "/placeholder.jpg"}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 12rem, (min-width: 640px) 9rem, 6.5rem"
                            className="object-cover"
                          />
                        </div>
                      </Link>

                      {/* Título, autores y datos */}
                      <div className="min-w-0">
                        <h2 className="text-xl! sm:text-2xl! lg:text-3xl! font-light leading-snug tracking-tight text-black">
                          <Link
                            href={`/libro/${libro.id}`}
                            className="p-0! underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-[#D4C078] focus-visible:decoration-[#D4C078] focus-visible:outline-none"
                          >
                            {libro.titulo}
                          </Link>
                        </h2>
                        <p className="mt-2 text-base sm:text-lg text-black">{principales}</p>
                        {restantes > 0 && (
                          <p className="text-sm sm:text-base text-gray-500">
                            y {restantes} {restantes === 1 ? "autor" : "autores"} más
                          </p>
                        )}
                        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm sm:text-base text-gray-600">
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
                      </div>

                      {/* Resumen y acciones (en celular, a todo el ancho debajo de la tapa) */}
                      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
                        <p className="text-base sm:text-lg leading-relaxed text-gray-700 texto-justificado">
                          {resumir(libro.resumen, 320)}
                        </p>
                        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
                          <Link
                            href={`/libro/${libro.id}`}
                            className="inline-block text-center bg-black text-white px-6! py-3! text-base transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                          >
                            Ver ficha<span className="sr-only"> de {libro.titulo}</span>
                          </Link>
                          {pdf && (
                            <a
                              href={pdf.url}
                              className="inline-block text-center border border-black text-black px-6! py-3! text-base transition-colors hover:bg-[#E6D690] active:bg-[#E6D690] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                            >
                              Descargar {pdf.tipo}
                              <span className="sr-only"> de {libro.titulo}</span>
                              {pdf.size && <span className="text-black/60"> ({tamanoArchivo(pdf.size)})</span>}
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
