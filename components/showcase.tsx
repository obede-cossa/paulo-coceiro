'use client'

import Image from 'next/image'
import { Star } from './icons'

export default function Showcase() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-secondary font-medium">Qualidade Excepcional</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
                Profissionalismo e Dedicação
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Com uma equipa altamente qualificada e equipamentos de última geração, garantimos os melhores resultados em cada tratamento.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Técnicos Especializados',
                  description: 'Profissionais com anos de experiência e formação contínua',
                },
                {
                  title: 'Produtos Premium',
                  description: 'Utilizamos apenas os melhores produtos do mercado',
                },
                {
                  title: 'Ambiente Luxuoso',
                  description: 'Espaço elegante e confortável para relaxar e desfrutar',
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 pt-1">
                    <Star className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="px-8 py-3 bg-secondary text-foreground font-medium rounded hover:bg-accent transition duration-300">
              Conheça-nos Melhor
            </button>
          </div>

          {/* Image */}
          <div className="relative h-96 lg:h-full rounded-lg overflow-hidden shadow-xl">
            <Image
              src="/salon-interior.png"
              alt="Salon Interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
