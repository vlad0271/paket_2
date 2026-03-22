import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Materials from '@/components/Materials'
import Gallery from '@/components/Gallery'
import Process from '@/components/Process'
import ForWho from '@/components/ForWho'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Features />
      <Materials />
      <Gallery />
      <Process />
      <ForWho />
      <ContactForm />
      <Footer />
    </main>
  )
}
