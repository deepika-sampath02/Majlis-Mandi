import { useEffect, useState } from 'react'
import Hero from './components/Hero.jsx'
import {
  Loader, Nav, Marquee, About, Dishes, MenuSection, ChefsAndReviews, ContactSection, Footer,
} from './components/Sections.jsx'
import ContentPage from './components/Pages.jsx'
import OrderCart, { OrderCartProvider } from './components/OrderCart.jsx'
import WhatsAppFab from './components/WhatsAppFab.jsx'
import useSiteMotion from './hooks/useSiteMotion.js'

function HomePage() {
  const [ready, setReady] = useState(false)

  // lift the loader once everything has loaded, then start the hero intro
  useEffect(() => {
    const go = () => setTimeout(() => setReady(true), 700)
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
  }, [])
  useEffect(() => { document.body.classList.toggle('ready', ready) }, [ready])

  useSiteMotion()

  return (
    <>
      <Loader />
      <Nav activePage="home" />
      <Hero ready={ready} />
      <main>
        <Marquee />
        <About />
        <Dishes />
        <MenuSection />
        <ChefsAndReviews />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

function AppContent() {
  const page = window.location.pathname.replace(/\/+$/, '').split('/').pop().toLowerCase()

  if (['about', 'services', 'menu', 'contact'].includes(page)) {
    return <ContentPage page={page} />
  }

  return <HomePage />
}

export default function App() {
  return (
    <OrderCartProvider>
        <AppContent />
        <OrderCart />
        <WhatsAppFab />
    </OrderCartProvider>
  )
}
