'use client'

import Image from 'next/image'
import { Scissors, Leaf, Sparkles, Hand } from './icons'

const services = [
  {
    id: 1,
    title: 'Cabeleireiro',
    description: 'Uma gama completa de serviços que dão cor, forma e textura ao seu cabelo.',
    icon: Scissors,
    image: '/service-haircut.png',
  },
  {
    id: 2,
    title: 'Saúde Capilar',
    description: 'Um cabelo forte e saudável é fundamental para alcançar o resultado que deseja.',
    icon: Leaf,
    image: '/service-skincare.png',
  },
  {
    id: 3,
    title: 'Estética',
    description: 'Uma gama completa de serviços de estética para cuidado do corpo e do rosto.',
    icon: Sparkles,
    image: '/service-skincare.png',
  },
  {
    id: 4,
    title: 'Mãos e Pés',
    description: 'Garanta a saúde e beleza das suas mãos e pés com um serviço especializado.',
    icon: Hand,
    image: '/service-nails.png',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-sm uppercase tracking-widest text-secondary font-medium">Nossos Serviços</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Experiências de Beleza Premium
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada serviço é cuidadosamente pensado para oferecer a melhor experiência e resultados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
              <div
                key={service.id}
                className="group bg-card rounded-lg overflow-hidden hover:shadow-lg transition duration-300 border border-border"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="inline-block p-3 bg-primary/10 rounded-lg">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-secondary text-foreground font-medium rounded hover:bg-accent transition duration-300">
            Ver Todos os Serviços
          </button>
        </div>
      </div>
    </section>
  )
}
