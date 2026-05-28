import { useEffect } from 'react'
import './styles/global.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Contact from './sections/Contact'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.2 }
    )

    elements.forEach(element => observer.observe(element))

    return () => {
      elements.forEach(element => observer.unobserve(element))
    }
  }, [])

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      <WhatsAppButton />
    </>
  )
}

export default App