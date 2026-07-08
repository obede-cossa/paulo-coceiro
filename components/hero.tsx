'use client'

import { ChevronDown } from './icons'

export default function Hero() {
  const scrollToServices = () => {
    const element = document.getElementById('services')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen bg-background overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex flex-col justify-center items-center text-center">
        <div className="space-y-8 max-w-3xl animate-fadeInUp">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-widest text-primary font-semibold">Bem-vindo a Paulo Couceiro</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground text-balance leading-tight">
              Desperte a sua Beleza
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Mais de 20 anos de experiência em cuidados de beleza e bem-estar. Descubra o nosso espaço premium no coração de Lisboa.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-fadeInUp animation-delay-200">
            <button
              onClick={scrollToServices}
              className="px-8 py-3 bg-primary text-background font-semibold rounded hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              Explorar Serviços
            </button>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded hover:bg-primary hover:text-background transition-all duration-300 transform hover:scale-105"
            >
              Agendar
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <button
            onClick={scrollToServices}
            className="text-primary hover:text-primary/70 transition p-2"
            aria-label="Scroll to services"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
