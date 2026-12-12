"use client"

import { useEffect, useState } from "react"
import { ShareNetwork, Check } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"

interface ShareButtonProps {
  url: string
  title: string
  text?: string
  className?: string
}

/**
 * En el celular (y navegadores que lo soportan) abre el menú de compartir del sistema
 * (WhatsApp, mail, etc.). Si no está disponible, copia el link y avisa "Link copiado".
 */
export function ShareButton({ url, title, text, className }: ShareButtonProps) {
  const [estado, setEstado] = useState<"inicial" | "copiado" | "error">("inicial")

  // Volver al texto original unos segundos después del aviso
  useEffect(() => {
    if (estado === "inicial") return
    const t = setTimeout(() => setEstado("inicial"), 2500)
    return () => clearTimeout(t)
  }, [estado])

  async function compartir() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text, url })
        return
      } catch (err) {
        // El usuario cerró el menú de compartir: no hacer nada
        if (err instanceof DOMException && err.name === "AbortError") return
        // Cualquier otro error: probar copiando el link
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setEstado("copiado")
    } catch {
      setEstado("error")
    }
  }

  return (
    <>
      <Button type="button" variant="outline" size="lg" onClick={compartir} className={className}>
        {estado === "copiado" ? (
          <Check className="w-4 h-4 mr-2" aria-hidden="true" />
        ) : (
          <ShareNetwork className="w-4 h-4 mr-2" aria-hidden="true" />
        )}
        {estado === "copiado" ? "Link copiado" : estado === "error" ? "No se pudo copiar" : "Compartir"}
      </Button>
      {/* Anuncia el resultado a lectores de pantalla */}
      <span className="sr-only" aria-live="polite">
        {estado === "copiado" ? "Link copiado al portapapeles" : estado === "error" ? "No se pudo copiar el link" : ""}
      </span>
    </>
  )
}
