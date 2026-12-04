import { Navbar } from '@/sections/Navbar'
import { Hero } from '@/sections/Hero'
import { Intro } from '@/sections/Intro'
import { Programs } from '@/sections/Programs'
import { Values } from '@/sections/Values'
import { Leadership } from '@/sections/Leadership'
import { Philosophy } from '@/sections/Philosophy'
import { Registration } from '@/sections/Registration'
import { FAQ } from '@/sections/FAQ'
import { FinalCTA } from '@/sections/FinalCTA'
import { Footer } from '@/sections/Footer'
import '../App.css'

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-white">
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Programs />
        <Values />
        <Leadership />
        <Philosophy />
        <Registration />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
