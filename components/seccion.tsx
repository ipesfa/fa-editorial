import type { ReactNode } from "react"

// Sección de página interna: línea fina de borde a borde, título a la izquierda
// y contenido a la derecha (en celular, uno debajo del otro). Se usa en
// Quiénes somos, Envío de proyectos y el Certamen.
export function Seccion({ titulo, bajada, children }: { titulo: string; bajada?: ReactNode; children: ReactNode }) {
  return (
    <section className="border-t border-black/15">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 py-10 sm:py-14 lg:py-20">
          <div className="lg:col-span-4">
            <h2 className="text-2xl! sm:text-3xl! lg:text-4xl! font-light leading-tight tracking-tight text-black">{titulo}</h2>
            {bajada && <div className="mt-3 text-base text-gray-600">{bajada}</div>}
          </div>
          <div className="lg:col-span-8 space-y-5 text-base sm:text-lg leading-relaxed text-gray-700 texto-justificado">{children}</div>
        </div>
      </div>
    </section>
  )
}

// Lista sobria: un ítem por renglón, separados por líneas finas.
export function Lista({ items }: { items: ReactNode[] }) {
  return (
    <ul className="divide-y divide-black/10 border-y border-black/10 text-left [hyphens:manual]">
      {items.map((item, i) => (
        <li key={i} className="py-3">
          {item}
        </li>
      ))}
    </ul>
  )
}
