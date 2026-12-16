import Link from "next/link"
import { pageMetadata } from "@/lib/site"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Seccion, Lista } from "@/components/seccion"
import { VideoEnBucle } from "@/components/video-en-bucle"

export const metadata = pageMetadata({
  title: "II Certamen Provincial de Literatura Julio ‘Mochi’ Leite",
  description:
    "Bases y cronograma del II Certamen Provincial de Literatura Julio ‘Mochi’ Leite para escritoras y escritores residentes en Tierra del Fuego. Poesía, cuento, novela y literatura infantil. Recepción de obras del 1 al 30 de abril de 2027.",
  path: "/certamen-julio-mochi-leite",
})

const CORREO = "certamenliterario@ipesfa-ushuaia.edu.ar"
// El mail, con un punto de corte opcional después de la @ (para pantallas angostas).
const correoCortable = (
  <span className="[hyphens:manual]">
    certamenliterario@<wbr />ipesfa-ushuaia.edu.ar
  </span>
)
// Disposición firmada: bases (Anexo I), Acuerdo de Edición (Anexo II) y
// formulario de autorización para menores (Anexo III), en un solo PDF.
const DISPOSICION = "/downloads/Disposicion-537-2026-Certamen-Julio-Mochi-Leite.pdf"
const claseLinkTexto =
  "p-0! text-black underline decoration-black/30 underline-offset-[0.2em] transition-colors hover:decoration-black"
const claseLinkCorreo =
  "p-0! text-black underline decoration-[#E6D690] decoration-[0.15em] underline-offset-[0.2em] transition-colors hover:decoration-[#D4C078]"

const categorias = [
  { nombre: "Poesía", extension: "Mínimo 10 versos, máximo 50 versos" },
  { nombre: "Narrativa breve: cuento", extension: "Hasta 20 páginas" },
  { nombre: "Narrativa: novela", extension: "Hasta 200 páginas" },
  { nombre: "Literatura infantil: relatos, poemas, libro álbum", extension: "Sin mínimo ni máximo de extensión" },
]

const fechas = [
  { que: "Recepción de originales", cuando: "1 al 30 de abril de 2027" },
  { que: "Evaluación del jurado", cuando: "Mayo a agosto de 2027" },
  { que: "Comunicación de resultados", cuando: "Septiembre de 2027" },
  { que: "Entrega de premios", cuando: "Octubre de 2027" },
]

// Filas de dos columnas separadas por líneas finas (categorías y cronograma).
function Filas({ filas }: { filas: { izquierda: string; derecha: string }[] }) {
  return (
    <dl className="divide-y divide-black/10 border-y border-black/10 text-left [hyphens:manual]">
      {filas.map((fila) => (
        <div key={fila.izquierda} className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-8 py-3 sm:py-4">
          <dt className="text-black">{fila.izquierda}</dt>
          <dd>{fila.derecha}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function CertamenJulioMochiLeitePage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Apertura sobre franja dorada de borde a borde */}
        <div className="bg-[#E6D690]">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16 lg:pb-24">
              <div className="lg:col-span-6">
                <h1 className="text-4xl! sm:text-5xl! md:text-6xl! font-light leading-[1.05] tracking-tight text-black mb-8 sm:mb-10">
                  II Certamen Provincial de Literatura Julio ‘Mochi’ Leite
                </h1>
                <p className="text-xl sm:text-2xl font-light leading-snug text-black/85 texto-justificado">
                  FA Editorial, el sello del IPES “Florentino Ameghino”, convoca a escritoras y escritores residentes en Tierra del Fuego. La recepción de obras es del 1 al 30 de abril de 2027.
                </p>
                <p className="mt-5 sm:mt-6 text-base sm:text-lg leading-relaxed text-black/80 texto-justificado">
                  Las obras ganadoras se publicarán en formato digital, de acceso libre y gratuito.
                </p>
                <a
                  href={DISPOSICION}
                  className="mt-8 sm:mt-10 inline-block text-center bg-black text-white px-8! py-4! text-base sm:text-lg transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  Descargar bases y anexos <span className="opacity-60 whitespace-nowrap">(PDF, 373 KB)</span>
                </a>
              </div>
              {/* El papel del video es blanco puro: con "multiply" desaparece y la tinta
                  queda dibujada sobre el dorado; los bordes de arriba y abajo se esfuman */}
              <div className="lg:col-span-6 lg:order-first">
                <VideoEnBucle
                  src="/video/certamen-julio-mochi-leite.mp4"
                  poster="/video/certamen-julio-mochi-leite.jpg"
                  ancho={1000}
                  alto={720}
                  etiqueta="Retrato animado en tinta de Julio ‘Mochi’ Leite"
                  className="block w-full h-auto mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_75%,transparent)]"
                />
              </div>
            </div>
          </div>
        </div>

        <Seccion titulo="Quiénes pueden participar">
          <Lista
            items={[
              "Residentes en la Provincia de Tierra del Fuego, Antártida e Islas del Atlántico Sur.",
              "Con 16 años cumplidos al cierre de la recepción. Entre 16 y 18 años no cumplidos se requiere autorización de un progenitor o representante legal.",
            ]}
          />
          <p>No pueden participar los integrantes del jurado ni del equipo de FA Editorial encargado del concurso.</p>
        </Seccion>

        <Seccion titulo="Categorías">
          <Filas filas={categorias.map((c) => ({ izquierda: c.nombre, derecha: c.extension }))} />
          <p>
            El tema es libre. Las obras deben ser originales e inéditas: no publicadas total ni parcialmente en papel o en digital, incluidos blogs, sitios web y redes sociales. No pueden tener compromisos editoriales previos ni estar pendientes de resolución en otros concursos, hasta la comunicación de los resultados.
          </p>
        </Seccion>

        <Seccion titulo="Formato de presentación">
          <Lista
            items={[
              "Hoja A4, Times New Roman 12, interlineado 1,5 y márgenes estándar.",
              "Archivo PDF o Word.",
              "El archivo no debe incluir el nombre de la persona autora; si usa seudónimo, solo debe figurar el seudónimo.",
            ]}
          />
        </Seccion>

        <Seccion titulo="Cómo enviar la obra">
          <p>
            Enviá la obra como archivo adjunto a{" "}
            <a href={`mailto:${CORREO}`} className={claseLinkCorreo}>
              {correoCortable}
            </a>
            , con este asunto:
          </p>
          <p className="text-left text-black border-l-2 border-[#E6D690] pl-4 sm:pl-5">
            II Certamen Provincial de Literatura Julio ‘Mochi’ Leite – [categoría] – [título de la obra]
          </p>
          <p>En el cuerpo del correo incluí:</p>
          <Lista
            items={[
              "Nombre y apellido, como figuran en el DNI",
              "Número de documento",
              "Fecha de nacimiento",
              "Domicilio, localidad y distrito de residencia",
              "Teléfono de contacto",
              "Título de la obra y categoría",
              "Seudónimo, si lo usás",
              "Una mini biografía de 4 o 5 líneas, que se publicará junto con la obra si resulta ganadora",
            ]}
          />
          <p>Copiá además esta declaración, sin modificaciones:</p>
          <blockquote className="text-black border-l-2 border-[#E6D690] pl-4 sm:pl-5">
            Declaro bajo juramento que soy autor/a exclusivo/a de la obra presentada, que es original e inédita, que no tiene compromisos editoriales previos, que no está pendiente de resolución en otros concursos y que no infringe derechos de terceros. Leí y acepto las bases del II Certamen Provincial de Literatura Julio “Mochi” Leite y el Acuerdo de Edición con Licencia Creative Commons de FA Editorial (Anexo I), incluida la autorización de publicación de la obra en caso de que resulte premiada o seleccionada.
          </blockquote>
          <p>FA Editorial acusará recibo por correo. No se admiten envíos incompletos ni fuera de término.</p>
        </Seccion>

        <Seccion titulo="Participantes menores de 18 años">
          <ol className="divide-y divide-black/10 border-y border-black/10 text-left [hyphens:manual]">
            {[
              "Enviar el correo con copia a la persona que autoriza.",
              <>
                Adjuntar el{" "}
                <a href={DISPOSICION} className={claseLinkTexto}>
                  formulario de autorización
                </a>{" "}
                (Anexo III de la disposición) completo y firmado, escaneado o fotografiado.
              </>,
              "La persona que autoriza debe responder al acuse de recibo con la palabra “Confirmo”. Sin esa respuesta, la inscripción no está completa.",
            ].map((paso, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] py-3">
                <span className="text-black">{i + 1}.</span>
                <span>{paso}</span>
              </li>
            ))}
          </ol>
        </Seccion>

        <Seccion titulo="Cronograma">
          <Filas filas={fechas.map((f) => ({ izquierda: f.que, derecha: f.cuando }))} />
        </Seccion>

        <Seccion titulo="Jurado y premios">
          <p>
            El jurado evalúa sin conocer la identidad de los autores. Establece un orden de mérito por categoría, puede otorgar menciones o declarar desierta una categoría, y su fallo es inapelable. Su composición se conocerá junto con los resultados.
          </p>
          <Lista
            items={[
              "Las obras ganadoras reciben medalla y diploma y son publicadas por FA Editorial.",
              "Cuentos, relatos y poesías se publican en antologías; las novelas y los libros álbum, en forma individual.",
              "Las obras no seleccionadas reciben diploma de participación.",
              "Los premios no son canjeables por dinero ni por otras prestaciones.",
            ]}
          />
        </Seccion>

        <Seccion titulo="Derechos de publicación">
          <p>
            Presentar una obra implica aceptar las bases y el Acuerdo de Edición. Las obras premiadas o seleccionadas se publican bajo licencia Creative Commons CC BY-NC-SA 4.0. La autoría conserva sus derechos morales y no cede derechos patrimoniales exclusivos. Quien resulte premiado puede renunciar a la publicación dentro de los 10 días corridos de notificado el fallo.
          </p>
        </Seccion>

        <Seccion titulo="Datos personales y consultas">
          <p>
            Los datos se usan solo para gestionar el certamen y el Acuerdo de Edición (Ley 25.326). Se difundirán el nombre o seudónimo, la localidad y el resultado. Para acceder, rectificar o suprimir tus datos, o hacer consultas, escribí a:
          </p>
          <p>
            <a href={`mailto:${CORREO}`} className={`${claseLinkCorreo} text-xl sm:text-2xl lg:text-3xl font-light`}>
              {correoCortable}
            </a>
          </p>
          <p className="text-base text-gray-600">
            Esta es una síntesis. Rigen las bases y condiciones aprobadas por la{" "}
            <a href={DISPOSICION} className={claseLinkTexto}>
              Disposición IPES “FA” N° 537/2026
            </a>
            .
          </p>
        </Seccion>

        <Seccion titulo="Edición anterior">
          <p>
            <Link
              href="/certamen-nini-bernardello"
              className={claseLinkTexto}
            >
              1er Certamen Provincial de Literatura Niní Bernardello
            </Link>
            , con la antología de los trabajos ganadores.
          </p>
        </Seccion>
      </main>
      <SiteFooter />
    </div>
  )
}
