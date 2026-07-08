'use client'

import Header from '@/components/header'
import Hero from '@/components/hero'
import Services from '@/components/services'
import Showcase from '@/components/showcase'
import About from '@/components/about'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <Services />
      <Showcase />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
