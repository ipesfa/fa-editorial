"use client"

import { useEffect, useRef } from "react"

// Video corto, sin sonido, que se repite solo (como una imagen animada).
// Arranca por JS para respetar "reducir movimiento": si la persona lo tiene
// activado, se queda quieto mostrando el primer cuadro (poster).
export function VideoEnBucle({
  src,
  poster,
  ancho,
  alto,
  etiqueta,
  className,
}: {
  src: string
  poster: string
  ancho: number
  alto: number
  etiqueta: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)")
    const actualizar = () => {
      if (reducir.matches) video.pause()
      else video.play().catch(() => {})
    }
    actualizar()
    reducir.addEventListener("change", actualizar)
    return () => reducir.removeEventListener("change", actualizar)
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      width={ancho}
      height={alto}
      muted
      loop
      playsInline
      preload="auto"
      aria-label={etiqueta}
      className={className}
    />
  )
}
