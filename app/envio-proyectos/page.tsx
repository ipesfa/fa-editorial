import { pageMetadata } from "@/lib/site"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Seccion } from "@/components/seccion"

export const metadata = pageMetadata({
  title: "Cómo publicar",
  description:
    "Presentá tu original a FA Editorial: descargá el formulario de presentación de propuestas y envialo por correo. Evaluamos cada proyecto y te contactamos con los pasos a seguir.",
  path: "/envio-proyectos",
})

const CORREO = "faeditorial@ipesfa-ushuaia.edu.ar"
// El mail, con un punto de corte opcional después de la @ (para pantallas angostas).
// Sin guiones automáticos dentro del mail.
const correoCortable = (
  <span className="[hyphens:manual]">
    faeditorial@<wbr />ipesfa-ushuaia.edu.ar
  </span>
)
const FORMULARIO = "https://drive.google.com/uc?export=download&id=1ELKsIy7DqdkG08dzPBJJBj20HGKEnlJG"

export default function EnvioProyectosPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Apertura sobre franja dorada de borde a borde */}
        <div className="bg-[#E6D690]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16 lg:pb-24">
            <h1 className="text-4xl! sm:text-5xl! md:text-6xl! lg:text-7xl! font-light tracking-tight text-black mb-8 sm:mb-12">
              Cómo publicar
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-snug text-black/85 texto-justificado">
              Para presentar tu original a FA Editorial, debés completar el formulario y enviarlo por correo a{" "}
              <a
                href={`mailto:${CORREO}`}
                className="p-0! text-black underline decoration-black/40 decoration-[0.08em] underline-offset-[0.2em] hover:decoration-black"
              >
                {correoCortable}
              </a>
              .
            </p>
            <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-black/80 texto-justificado">
              Realizaremos una evaluación del proyecto y nos pondremos en contacto para informarte acerca de los pasos a seguir.
            </p>
          </div>
        </div>
        </div>

        <Seccion
          titulo="Formulario de presentación de propuestas"
          bajada={
            <>
              <p>FA Ediciones</p>
              <p>Colección: Prácticas y Saberes</p>
            </>
          }
        >
          <p className="texto-justificado">
            Para la instancia de presentación, se requiere completar todos los ítems que se detallan a continuación.
            El presente formulario junto con el CV de lxs Docentes Responsables del proyecto deberá ser enviado a la Jefatura de Investigación.
          </p>
          <p className="texto-justificado">Descargá el formulario completo, completalo y envialo por email a {correoCortable}.</p>
          <div className="flex flex-col sm:flex-row gap-4 pt-3">
            <a
              href={FORMULARIO}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-center bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Descargar formulario
            </a>
            <a
              href={`mailto:${CORREO}`}
              className="inline-block text-center border border-black text-black px-8! py-4! text-base sm:text-lg transition-colors hover:bg-[#E6D690] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            >
              Enviar propuesta
            </a>
          </div>
        </Seccion>

        <Seccion titulo="¿Tenés alguna pregunta?">
          <p className="texto-justificado">
            Si necesitás más información sobre el proceso de publicación o tenés dudas sobre el formulario, no dudes en contactarnos.
          </p>
          <p>
            <a
              href={`mailto:${CORREO}`}
              className="p-0! text-xl sm:text-2xl lg:text-3xl font-light text-black underline decoration-[#E6D690] decoration-[0.15em] underline-offset-[0.2em] transition-colors hover:decoration-[#D4C078]"
            >
              {correoCortable}
            </a>
          </p>
        </Seccion>
      </main>
      <SiteFooter />
    </div>
  )
}
