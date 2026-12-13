import { pageMetadata } from "@/lib/site"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Seccion } from "@/components/seccion"

export const metadata = pageMetadata({
  title: "Quiénes somos",
  description:
    "FA Editorial se propone visibilizar y jerarquizar la producción cultural del Instituto Florentino Ameghino, promoviendo la democratización del conocimiento a través de publicaciones digitales gratuitas.",
  path: "/quienes-somos",
})

export default function QuienesSomosPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Apertura */}
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-7xl mx-auto pt-12 sm:pt-16 lg:pt-24 pb-12 sm:pb-16 lg:pb-24">
            <h1 className="text-4xl! sm:text-5xl! md:text-6xl! lg:text-7xl! font-light tracking-tight text-black mb-8 sm:mb-12">
              Quiénes somos
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-snug text-gray-800 texto-justificado">
              FA Editorial se propone visibilizar y jerarquizar la producción cultural del Instituto Florentino Ameghino,
              promoviendo la democratización del conocimiento a través de publicaciones digitales gratuitas.
            </p>
          </div>
        </div>

        <Seccion titulo="Nuestro propósito">
          <p>
            FA Editorial se propone visibilizar y jerarquizar la producción cultural llevada adelante por el equipo docente que compone el Instituto Florentino Ameghino. Una institución educativa de nivel superior debe promover de forma activa las reflexiones teóricas, educativas, los resultados de las investigaciones individuales y colectivas, como también la elaboración artística y cultural.
          </p>
          <p>
            Ello permite establecer articulaciones estratégicas con distintas franjas de la sociedad: instituciones educativas en sus múltiples niveles, movimientos sociales, culturales, organismos públicos y privados.
          </p>
        </Seccion>

        <Seccion titulo="El libro como dispositivo mediador">
          <p>
            El libro, históricamente, se ha configurado como el dispositivo mediador clave y por excelencia entre las instituciones educativas y los miembros de la sociedad con quienes desea interactuar. Una editorial es una manera de participar activa y creativamente en los debates intelectuales, culturales y académicos contemporáneos.
          </p>
          <p>
            De manera complementaria, entendemos que democratizar la producción de conocimiento es un principio fundamental de la educación pública y de calidad.
          </p>
        </Seccion>

        <Seccion titulo="Proceso de evaluación académica">
          <p>
            Para FA Editorial es sustancial que todas las producciones sigan un proceso de evaluación académica (conformado por docentes de la institución y externos) que considere el impacto, la relevancia, su aporte (histórico, artístico, didáctico o teórico) al campo de conocimiento en que el material se inscriba, su actualidad e innovación.
          </p>
        </Seccion>

        <Seccion titulo="Publicaciones digitales y gratuitas">
          <p>
            Las publicaciones son digitales y gratuitas. Se trata de acentuar el valor de la circulación de las ideas y la visibilización de la producción académica y cultural del Instituto con una mirada atenta sobre la biodiversidad.
          </p>
          <p>
            Al mismo tiempo, las transformaciones en la producción editorial, atravesada por procesos de digitalización de lo cultural y de economía de plataformas, el acceso a los saberes se ve garantizado mediante su circulación en formato digital en tanto puede ser leído en múltiples dispositivos.
          </p>
          <p>
            La segmentación del mercado editorial a escala nacional e internacional, los problemas de distribución, han puesto en crisis a los grandes sellos editoriales.
          </p>
        </Seccion>

        {/* Filosofía: la frase que resume la editorial, en franja dorada de borde a borde */}
        <section className="bg-[#E6D690]">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-7xl mx-auto py-14 sm:py-20 lg:py-28">
              <h2 className="text-base! sm:text-lg! font-normal text-black/70 mb-6 sm:mb-8">Nuestra filosofía</h2>
              <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.15] tracking-tight text-black">
                En esa trama, se trata de poner de relieve que lo importante es que circulen las ideas y no simplemente los libros.
              </p>
            </div>
          </div>
        </section>

        <Seccion titulo="Nuestro equipo">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <h3 className="text-lg! sm:text-xl! font-normal text-black mb-3">Dirección editorial</h3>
              <p>
                Nuestro equipo editorial está compuesto por profesionales especializados en diferentes áreas del conocimiento, comprometidos con la excelencia académica y la democratización del saber.
              </p>
            </div>
            <div>
              <h3 className="text-lg! sm:text-xl! font-normal text-black mb-3">Evaluación académica</h3>
              <p>
                Contamos con un comité de evaluación conformado por docentes de la institución y expertos externos que garantizan la calidad y relevancia de todas nuestras publicaciones.
              </p>
            </div>
          </div>
        </Seccion>

        <Seccion titulo="Contacto">
          <p>
            Para más información sobre nuestras publicaciones o para proponer nuevos proyectos editoriales, no dudes en contactarnos.
          </p>
          <p>
            <a
              href="mailto:faeditorial@ipesfa-ushuaia.edu.ar"
              className="p-0! text-xl sm:text-2xl lg:text-3xl font-light text-black underline decoration-[#E6D690] decoration-[0.15em] underline-offset-[0.2em] break-all transition-colors hover:decoration-[#D4C078]"
            >
              faeditorial@ipesfa-ushuaia.edu.ar
            </a>
          </p>
        </Seccion>
      </main>
      <SiteFooter />
    </div>
  )
}
