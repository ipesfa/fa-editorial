import type { ReactNode } from "react"
import { pageMetadata, tamanoArchivo } from "@/lib/site"
import Image from "next/image"
import Link from "next/link"
import { libros } from "@/data/libros"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Seccion, Lista } from "@/components/seccion"

export const metadata = pageMetadata({
  title: "1er Certamen Provincial de Literatura Niní Bernardello",
  description:
    "Bases, condiciones y cronograma del 1er Certamen Provincial de Literatura Niní Bernardello para escritorxs residentes en Tierra del Fuego. Poesía y narrativa breve.",
  path: "/certamen-nini-bernardello",
})

const CORREO = "certamenliterario@ipesfa-ushuaia.edu.ar"

// La antología del certamen en el catálogo (si se oculta con publicado: false,
// la página vuelve a mostrar el aviso de "Próximamente").
const antologia = libros.find((libro) => libro.id === "5")
const pdfAntologia = antologia?.formatos?.find((f) => f.tipo === "PDF")

const fechas = [
  { cuando: "1° al 30 de abril de 2026", que: "Recepción de originales" },
  { cuando: "Mayo a agosto de 2026", que: "Período de evaluación" },
  { cuando: "Septiembre de 2026", que: "Comunicación de resultados" },
  { cuando: "Octubre de 2026", que: "Entrega de premios" },
]

function Subtitulo({ children }: { children: ReactNode }) {
  return <h3 className="text-lg! sm:text-xl! font-normal text-black mb-2">{children}</h3>
}

export default function CertamenNiniBernardelloPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Apertura y antología sobre un bloque dorado de borde a borde */}
        <div className="bg-[#E6D690]">
        {/* Apertura: título y afiche */}
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16 lg:pb-24">
            <div className="lg:col-span-7">
              <h1 className="text-4xl! sm:text-5xl! md:text-6xl! lg:text-7xl! font-light leading-[1.05] tracking-tight text-black mb-6 sm:mb-10">
                1er Certamen Provincial de Literatura Niní Bernardello
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-snug text-black/80">
                El certamen finalizó. Estas fueron sus bases, condiciones y cronograma de participación.
              </p>
            </div>
            <div className="lg:col-span-5">
              <Image
                src="/1er-certamen.jpg"
                alt="Afiche del 1er Certamen Provincial de Literatura Niní Bernardello"
                width={1080}
                height={1350}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>

        {/* La antología, separada de la apertura por una línea fina */}
        <section className="border-t border-black/20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto py-12 sm:py-16 lg:py-20">
              {antologia ? (
                <>
                  <p className="text-base sm:text-lg text-black/70 mb-4">Ya está disponible</p>
                  <h2 className="text-3xl! sm:text-4xl! lg:text-5xl! font-light leading-[1.15] tracking-tight text-black mb-5 sm:mb-6">
                    Antología con los trabajos ganadores
                  </h2>
                  <p className="text-lg sm:text-xl leading-relaxed text-black/80 texto-justificado">
                    Los poemas y cuentos premiados y distinguidos con menciones por el jurado, reunidos en una edición digital y gratuita de FA Editorial.
                  </p>
                  <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <Link
                      href={`/libro/${antologia.id}`}
                      className="inline-block text-center bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                    >
                      Ver ficha<span className="sr-only"> de la antología</span>
                    </Link>
                    {pdfAntologia && (
                      <a
                        href={pdfAntologia.url}
                        className="inline-block text-center border border-black text-black px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black hover:text-white active:bg-black active:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                      >
                        Descargar PDF<span className="sr-only"> de la antología</span>
                        {pdfAntologia.size && <span className="opacity-60"> ({tamanoArchivo(pdfAntologia.size)})</span>}
                      </a>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-base sm:text-lg text-black/70 mb-4">Próximamente</p>
                  <h2 className="text-3xl! sm:text-4xl! lg:text-5xl! font-light leading-[1.15] tracking-tight text-black mb-5 sm:mb-6">
                    Edición de la antología con los trabajos ganadores
                  </h2>
                  <p className="text-lg sm:text-xl leading-relaxed text-black/80 texto-justificado">
                    Próximamente se publicará la antología con los trabajos ganadores del certamen, para que esté disponible para toda la comunidad.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>
        </div>

        <Seccion titulo="Categorías y extensión de las obras">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <Subtitulo>Poemas</Subtitulo>
              <Lista items={["Mínimo: 10 versos", "Máximo: 50 versos"]} />
            </div>
            <div>
              <Subtitulo>Narrativa breve</Subtitulo>
              <Lista items={["Cuentos: hasta 20 páginas", "Novelas: hasta 200 páginas"]} />
            </div>
          </div>
        </Seccion>

        <Seccion titulo="Fechas importantes">
          <dl className="divide-y divide-black/10 border-y border-black/10">
            {fechas.map((fecha) => (
              <div key={fecha.que} className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-8 py-3 sm:py-4 text-left">
                <dt className="text-black">{fecha.cuando}</dt>
                <dd>{fecha.que}</dd>
              </div>
            ))}
          </dl>
        </Seccion>

        <Seccion titulo="Condiciones para presentarse">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <Subtitulo>Podrán participar</Subtitulo>
              <Lista items={["Escritorxs residentes en Tierra del Fuego", "Mayores de 16 años"]} />
            </div>
            <div>
              <Subtitulo>Condiciones de la obra</Subtitulo>
              <Lista
                items={[
                  "Tema libre",
                  "Obra inédita",
                  "La obra no debe tener compromisos editoriales previos",
                  "La obra no debe encontrarse pendiente de resolución en otros concursos",
                ]}
              />
            </div>
          </div>
        </Seccion>

        <Seccion titulo="Aspectos formales de presentación">
          <Lista
            items={[
              "Formato de página: Hoja A4",
              "Tipografía: Times New Roman, tamaño 12",
              "Interlineado: 1,5",
              "Márgenes: preestablecidos del documento (configuración estándar)",
            ]}
          />
          <p>
            Las obras deberán enviarse en archivo digital (por ejemplo, PDF o Word) adjunto al correo electrónico junto con los datos solicitados en el cuerpo del mensaje.
          </p>
        </Seccion>

        <Seccion titulo="Datos a incluir en el cuerpo del correo electrónico">
          <p>Al momento de enviar la obra, se solicita incluir en el cuerpo del correo:</p>
          <Lista
            items={[
              "Nombre y apellido (tal como figura en el DNI)",
              "N.º de documento",
              "Domicilio y lugar de residencia, localidad y distrito",
              "Teléfono de contacto",
              "Título de la obra (y seudónimo, en caso de que se decida utilizarlo)",
              "Fecha de nacimiento",
            ]}
          />
        </Seccion>

        <Seccion titulo="Premios del certamen">
          <p>Las obras de los autores ganadores serán publicadas en FA Editorial.</p>
          <p>
            En el caso de los cuentos y de la poesía, se publicará una antología que reúna los trabajos en orden de mérito según la evaluación realizada por el jurado.
          </p>
          <p>
            Aquellos trabajos que no se publiquen según el criterio del jurado, obtendrán un diploma por su participación y serán considerados para otros proyectos de la editorial en caso de que los autores así lo consideren.
          </p>
        </Seccion>

        <Seccion titulo="Consultas">
          <p>
            <a
              href={`mailto:${CORREO}`}
              className="p-0! text-xl sm:text-2xl lg:text-3xl font-light text-black underline decoration-[#E6D690] decoration-[0.15em] underline-offset-[0.2em] transition-colors hover:decoration-[#D4C078] [hyphens:manual]"
            >
              certamenliterario@<wbr />ipesfa-ushuaia.edu.ar
            </a>
          </p>
        </Seccion>
      </main>
      <SiteFooter />
    </div>
  )
}
