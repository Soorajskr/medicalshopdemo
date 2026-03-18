import { useEffect } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Categories from './components/Categories'
import Products from './components/Products'
import ServicesStrip from './components/ServicesStrip'
import Prescription from './components/Prescription'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import ChatWidget from './components/ChatWidget'

export default function App() {
  useEffect(() => {
    // Loader
    setTimeout(() => document.querySelector('.loader')?.classList.add('done'), 1800)

    // Scroll progress
    const onScroll = () => {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
      const prog = document.getElementById('prog')
      if (prog) prog.style.width = pct + '%'
      document.getElementById('main-nav')?.classList.toggle('scrolled', window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)

    // Reveal observer
    const ro = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.07 }
    )
    const observe = () => document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => ro.observe(el))
    observe()
    setTimeout(observe, 500)

    // Counter animation
    const counterObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target
          const target = parseInt(el.dataset.target)
          const suffix = el.dataset.suffix || ''
          if (!target) return
          let start = 0
          const dur = 1800
          let startTime = null
          const step = ts => {
            if (!startTime) startTime = ts
            const progress = Math.min((ts - startTime) / dur, 1)
            const ease = 1 - Math.pow(1 - progress, 4)
            el.textContent = Math.floor(ease * target) + suffix
            if (progress < 1) requestAnimationFrame(step)
            else el.textContent = target + suffix
          }
          requestAnimationFrame(step)
          counterObs.unobserve(el)
        }
      })
    }, { threshold: 0.5 })
    setTimeout(() => document.querySelectorAll('[data-target]').forEach(el => counterObs.observe(el)), 600)

    return () => {
      window.removeEventListener('scroll', onScroll)
      ro.disconnect()
      counterObs.disconnect()
    }
  }, [])

  return (
    <>
      <div id="prog" />
      <Loader />
      <ChatWidget />
      <FloatingButtons />
      <Navbar />
      <Hero />
      <Ticker />
      <Categories />
      <Products />
      <ServicesStrip />
      <Prescription />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
