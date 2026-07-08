'use client'

import { MapPin, Phone, Mail, Clock } from './icons'

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-widest text-secondary font-medium">Sobre Nós</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
                Seu Espaço de Beleza e Bem-estar
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                No coração da capital portuguesa, o espaço Paulo Couceiro Cabeleireiros prima pela elegância e pelo conforto. Há mais de 20 anos, consolidamos a nossa reputação como referência em serviços de beleza premium.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Dispomos de uma equipa de profissionais altamente qualificados e prontos para alcançar seus objetivos de beleza e bem-estar. Cada cliente é tratado como único, com atención personalizada.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-serif font-semibold text-foreground">Contactos</h3>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Localização</p>
                    <p className="text-sm text-muted-foreground">Parque das Nações, Av. Dom João II, nº 41 G, 1990-094 Lisboa</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Telefone</p>
                    <p className="text-sm text-muted-foreground">21 895 6065</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-sm text-muted-foreground">info@paulocouceiro.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xl font-serif font-semibold text-foreground">Horário</h3>
              <div className="flex gap-3 items-start">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p>Segunda a Sexta: 10:00 - 19:00</p>
                  <p>Sábado: 10:00 - 18:00</p>
                  <p>Domingo: Fechado</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '20+', label: 'Anos de Experiência' },
                { number: '50+', label: 'Profissionais' },
                { number: '10k+', label: 'Clientes Satisfeitos' },
                { number: '100%', label: 'Satisfação' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-8 text-center hover:border-secondary transition duration-300"
                >
                  <p className="text-4xl md:text-5xl font-serif font-bold text-secondary mb-2">
                    {stat.number}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 bg-secondary/10 rounded-lg p-8 border border-secondary/20">
              <h3 className="text-lg font-serif font-semibold text-foreground">Missão</h3>
              <p className="text-muted-foreground leading-relaxed">
                Oferecer experiências transformadoras de beleza e bem-estar, combinando técnicas inovadoras com o mais elevado padrão de qualidade e atendimento personalizado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
