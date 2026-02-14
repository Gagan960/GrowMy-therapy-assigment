import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { About } from '@/components/About'
import { OurOffice } from '@/components/OurOffice'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden scroll-smooth">
      <Header />
      <Hero />
      <Services />
      <About />
      <OurOffice />
      <CTA />
      <Footer />
    </main>
  )
}
