import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useEffect(() => {
    const splash = document.getElementById('app-splash')
    if (!splash) return undefined

    let dismissed = false
    const dismiss = () => {
      if (dismissed) return
      dismissed = true
      document.documentElement.classList.remove('splash-active')
      splash.classList.add('splash-exit')
      setTimeout(() => splash.remove(), 460)
    }

    const minDisplay = new Promise((r) => setTimeout(r, 700))
    const maxCap = new Promise((r) => setTimeout(r, 2400))

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve()

    const heroImagesReady = Promise.all(
      Array.from(document.querySelectorAll('img[fetchpriority="high"]')).map((img) => {
        if (img.complete) return img.decode ? img.decode().catch(() => {}) : Promise.resolve()
        return new Promise((r) => {
          img.addEventListener('load', r, { once: true })
          img.addEventListener('error', r, { once: true })
        })
      }),
    )

    Promise.race([
      Promise.all([minDisplay, fontsReady, heroImagesReady]),
      maxCap,
    ]).then(dismiss)

    return undefined
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
