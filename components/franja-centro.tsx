"use client"

import { useEffect } from "react"

// En pantallas táctiles (sin mouse) pinta de dorado la franja .franja-centro
// que queda en el centro de la pantalla. Para que no parpadee al deslizar
// rápido, la franja se activa recién cuando se queda un momento en el centro;
// la que sale del centro se apaga enseguida. El color y el fundido están en
// globals.css ([data-activa]).
const ESPERA_MS = 180

export function FranjaCentro() {
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return

    let activa: HTMLElement | null = null
    let espera: number | undefined
    let cuadro: number | undefined

    const enElCentro = () => {
      const centro = window.innerHeight / 2
      for (const el of document.querySelectorAll<HTMLElement>(".franja-centro")) {
        const r = el.getBoundingClientRect()
        if (r.top <= centro && r.bottom >= centro) return el
      }
      return null
    }

    const activar = (el: HTMLElement | null) => {
      if (activa === el) return
      activa?.removeAttribute("data-activa")
      el?.setAttribute("data-activa", "")
      activa = el
    }

    const revisar = () => {
      cuadro = undefined
      const candidata = enElCentro()
      // La franja activa que se fue del centro se apaga de inmediato.
      if (activa && activa !== candidata) activar(null)
      window.clearTimeout(espera)
      if (candidata && candidata !== activa) {
        espera = window.setTimeout(() => {
          if (enElCentro() === candidata) activar(candidata)
        }, ESPERA_MS)
      }
    }

    const alScrollear = () => {
      if (cuadro === undefined) cuadro = window.requestAnimationFrame(revisar)
    }

    revisar()
    window.addEventListener("scroll", alScrollear, { passive: true })
    window.addEventListener("resize", alScrollear)
    return () => {
      window.removeEventListener("scroll", alScrollear)
      window.removeEventListener("resize", alScrollear)
      window.clearTimeout(espera)
      if (cuadro !== undefined) window.cancelAnimationFrame(cuadro)
      activar(null)
    }
  }, [])

  return null
}
