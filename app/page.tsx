import type React from 'react';
import { SiteHeader } from '@/components/site-header';
import { HighlightsSection } from '@/components/highlights-section';
import { CollectionsTiles } from '@/components/collections-tiles';
import { AuthorsGrid } from '@/components/authors-grid';
import { SiteFooter } from '@/components/site-footer';
import { FaLogo } from '@/components/fa-logo';

const PALABRA = "EDITORIAL";

export default function FAEditorialHomePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" tabIndex={-1}>
        {/* Hero: animación de entrada solo con CSS (ver "Hero de la portada" en globals.css) */}
        <section className="relative bg-white py-8 sm:py-12 lg:py-16 min-h-[78vh] sm:min-h-[84vh] flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center justify-center text-center space-y-6 sm:space-y-8 lg:space-y-10">
              {/* Logo y EDITORIAL al lado */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 lg:gap-10">
                <FaLogo animado titulo="" className="w-40 sm:w-52 lg:w-64 xl:w-76 h-auto text-black" />

                <div className="flex items-center justify-center">
                  <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-[#E6D690] uppercase tracking-wider leading-none">
                    {/* Los lectores de pantalla leen el nombre completo una sola vez, no letra por letra */}
                    <span className="sr-only">FA Editorial</span>
                    <span aria-hidden="true">
                      {PALABRA.split("").map((letra, i) => (
                        <span key={i} className="hero-letra" style={{ "--i": i } as React.CSSProperties}>
                          {letra}
                        </span>
                      ))}
                    </span>
                  </h1>
                </div>
              </div>

              <p className="hero-bajada text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed font-light">
                Descubrí las mejores publicaciones académicas y culturales
              </p>
            </div>
          </div>
        </section>

        <HighlightsSection />
        <CollectionsTiles />
        <AuthorsGrid />
      </main>
      <SiteFooter />
    </>
  );
}
