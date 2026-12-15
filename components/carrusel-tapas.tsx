"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react"

// Fila de tapas que se desliza hacia el costado (en el celular, con el dedo;
// en la computadora, con las flechas junto al título o el trackpad). Cada
// deslizamiento se detiene al borde de una tapa. Las flechas solo aparecen si
// hay tapas fuera de la pantalla. Los elementos <li> llegan como children.
export function CarruselTapas({ titulo, children }: { titulo: string; children: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null)
  const [puede, setPuede] = useState({ atras: false, adelante: false })

  useEffect(() => {
    const ul = lista.current
    if (!ul) return
    const actualizar = () => {
      setPuede({
        atras: ul.scrollLeft > 4,
        adelante: ul.scrollLeft + ul.clientWidth < ul.scrollWidth - 4,
      })
    }
    actualizar()
    ul.addEventListener("scroll", actualizar, { passive: true })
    window.addEventListener("resize", actualizar)
    return () => {
      ul.removeEventListener("scroll", actualizar)
      window.removeEventListener("resize", actualizar)
    }
  }, [])

  // Avanza o retrocede de a una tapa.
  const mover = (sentido: 1 | -1) => {
    const ul = lista.current
    const tapa = ul?.querySelector("li")
    if (!ul || !tapa) return
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ul.scrollBy({ left: sentido * tapa.offsetWidth, behavior: suave ? "smooth" : "auto" })
  }

  const hayMas = puede.atras || puede.adelante
  const flecha =
    "flex items-center justify-center w-12 h-12 p-0! min-h-0! border border-black text-black transition-colors hover:bg-[#E6D690] active:bg-[#E6D690] disabled:opacity-25 disabled:hover:bg-transparent disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-end justify-between gap-6 mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-black tracking-tight">{titulo}</h2>
          {hayMas && (
            <div className="hidden md:flex gap-3">
              <button type="button" onClick={() => mover(-1)} disabled={!puede.atras} aria-label="Ver tapas anteriores" aria-controls="carrusel-tapas" className={flecha}>
                <ArrowLeft size={22} aria-hidden />
              </button>
              <button type="button" onClick={() => mover(1)} disabled={!puede.adelante} aria-label="Ver más tapas" aria-controls="carrusel-tapas" className={flecha}>
                <ArrowRight size={22} aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
      <ul
        id="carrusel-tapas"
        ref={lista}
        className="flex overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </>
  )
}
