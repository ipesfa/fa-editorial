interface FaLogoProps {
  className?: string
  /** Anima la entrada de las piezas del logo (ver .fa-logo-animado en globals.css) */
  animado?: boolean
  /** Muestra solo la A (los dos triángulos), como el ícono del sitio. Se usa en el header. */
  soloA?: boolean
  /** Texto alternativo. Si el logo es decorativo (hay texto al lado que ya lo nombra), pasar "" */
  titulo?: string
}

/**
 * Logo FA en vector (redibujado del PNG original): nítido a cualquier tamaño.
 * Toma el color del texto (currentColor): usar text-black, text-white, etc.
 */
export function FaLogo({ className, animado = false, soloA = false, titulo = "FA Editorial" }: FaLogoProps) {
  const decorativo = titulo === ""
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      // Logo completo, o recortado a la zona de la A
      viewBox={soloA ? "145 6 237 259.5" : "6 6 376 259.5"}
      fill="currentColor"
      className={`${animado ? "fa-logo-animado " : ""}${className ?? ""}`}
      role={decorativo ? undefined : "img"}
      aria-hidden={decorativo ? true : undefined}
      aria-label={decorativo ? undefined : titulo}
    >
      {/* F */}
      {!soloA && (
        <path className="fa-pieza fa-pieza-f" d="M6.5 7.3H196V78L107.7 11.1 90.3 10.8V132.3H108.5L160.6 98.1V175.7L108 137H90.3V265H6.5Z" />
      )}
      {/* A: triángulo chico */}
      <path className="fa-pieza fa-pieza-a1" d="M200.9 144.9 255 265H145.3Z" />
      {/* A: triángulo grande */}
      <path className="fa-pieza fa-pieza-a2" d="M263.6 6.6 381.7 265H290L218.2 105.1Z" />
    </svg>
  )
}
