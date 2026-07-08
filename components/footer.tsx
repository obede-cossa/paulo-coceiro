'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Facebook } from './icons'

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Paulo Couceiro"
              width={40}
              height={40}
              className="h-10 w-auto invert"
            />
            <p className="text-sm text-background/80">
              Paulo Couceiro Cabeleireiros é um espaço que celebra a beleza e bem-estar na cidade de Lisboa.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="font-semibold text-background">Navegação</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li><Link href="#home" className="hover:text-background transition">Home</Link></li>
              <li><Link href="#services" className="hover:text-background transition">Serviços</Link></li>
              <li><Link href="#about" className="hover:text-background transition">Sobre</Link></li>
              <li><Link href="#contact" className="hover:text-background transition">Contacto</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-background">Serviços</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li><Link href="#" className="hover:text-background transition">Cabeleireiro</Link></li>
              <li><Link href="#" className="hover:text-background transition">Saúde Capilar</Link></li>
              <li><Link href="#" className="hover:text-background transition">Estética</Link></li>
              <li><Link href="#" className="hover:text-background transition">Mãos e Pés</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-background">Contacto</h4>
            <div className="space-y-2 text-sm text-background/80">
              <p>Parque das Nações</p>
              <p>Av. Dom João II, nº 41 G</p>
              <p>1990-094 Lisboa</p>
              <p className="pt-2">21 895 6065</p>
              <p>info@paulocouceiro.com</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-background/80">
            <p>&copy; 2025 Paulo Couceiro Cabeleireiros. Todos os direitos reservados.</p>
          </div>

          {/* Social */}
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/80 hover:text-background transition"
              aria-label="Instagram"
            >
              <Instagram />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/80 hover:text-background transition"
              aria-label="Facebook"
            >
              <Facebook />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
