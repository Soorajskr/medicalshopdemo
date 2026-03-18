import { useEffect, useRef } from 'react'
import './Hero.css'

const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, particles = [], animId

    const resize = () => {
      W = canvas.width = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * W; this.y = Math.random() * H
        this.r = Math.random() * 1.5 + 0.3
        this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3
        this.a = Math.random() * 0.4 + 0.05
      }
      update() { this.x += this.vx; this.y += this.vy; if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset() }
      draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(0,192,122,${this.a})`; ctx.fill() }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => { p.update(); p.draw() })
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y)
          if (d < 110) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(0,192,122,${0.08 * (1 - d / 110)})`; ctx.lineWidth = 0.5; ctx.stroke() }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId) }
  }, [])

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-grid" />
      <div className="hero-orb hero-orb1" />
      <div className="hero-orb hero-orb2" />
      <div className="hero-orb hero-orb3" />

      {/* Molecule decoration */}
      <svg className="hero-molecule" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="8" fill="none" stroke="rgba(0,192,122,0.4)" strokeWidth="1.5"/>
        <circle cx="140" cy="60" r="6" fill="none" stroke="rgba(0,192,122,0.3)" strokeWidth="1.5"/>
        <circle cx="60" cy="60" r="6" fill="none" stroke="rgba(0,232,150,0.3)" strokeWidth="1.5"/>
        <circle cx="140" cy="140" r="6" fill="none" stroke="rgba(0,192,122,0.3)" strokeWidth="1.5"/>
        <circle cx="60" cy="140" r="6" fill="none" stroke="rgba(0,232,150,0.3)" strokeWidth="1.5"/>
        <circle cx="100" cy="30" r="5" fill="none" stroke="rgba(0,192,122,0.2)" strokeWidth="1.5"/>
        <circle cx="100" cy="170" r="5" fill="none" stroke="rgba(0,192,122,0.2)" strokeWidth="1.5"/>
        <line x1="100" y1="92" x2="140" y2="66" stroke="rgba(0,192,122,0.2)" strokeWidth="1"/>
        <line x1="100" y1="92" x2="60" y2="66" stroke="rgba(0,192,122,0.2)" strokeWidth="1"/>
        <line x1="100" y1="108" x2="140" y2="134" stroke="rgba(0,192,122,0.2)" strokeWidth="1"/>
        <line x1="100" y1="108" x2="60" y2="134" stroke="rgba(0,192,122,0.2)" strokeWidth="1"/>
        <line x1="100" y1="92" x2="100" y2="35" stroke="rgba(0,192,122,0.15)" strokeWidth="1"/>
        <line x1="100" y1="108" x2="100" y2="165" stroke="rgba(0,192,122,0.15)" strokeWidth="1"/>
      </svg>

      <div className="hero-inner sw">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="live-dot" />
            Trusted Since 2005 · Payyanur's #1 Pharmacy
          </div>
          <h1 className="hero-h1">
            Your Health,<br />
            <span className="hero-grad">Delivered</span><br />
            to Your Door
          </h1>
          <p className="hero-desc">Order medicines via WhatsApp. Upload your prescription and get genuine medicines delivered within 2 hours anywhere in Payyanur. Call <a href={`tel:+91${PHONE}`} className="hero-phone">97424 81884</a>.</p>
          <div className="hero-btns">
            <a className="btn-primary" href={`${WA}?text=Hi, I want to order medicines`} target="_blank" rel="noreferrer">💊 Order via WhatsApp</a>
            <a className="btn-wa" href={`${WA}?text=Hi, I want to upload my prescription`} target="_blank" rel="noreferrer">📋 Upload Prescription</a>
            <a className="btn-outline" href={`tel:+91${PHONE}`}>📞 97424 81884</a>
          </div>
          <div className="hero-perks">
            <div className="perk"><span>🚀</span>2-Hour Delivery</div>
            <div className="perk"><span>✅</span>Genuine Medicines</div>
            <div className="perk"><span>💰</span>Best Prices</div>
            <div className="perk"><span>🔒</span>Licensed Pharmacist</div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-card">
            <div className="hc-head">
              <div className="hc-title">💊 Quick Order</div>
              <div className="hc-live"><span className="live-dot-sm" />Live</div>
            </div>
            <div className="hc-body">
              <div className="hc-pills" id="hero-pills">
                {['Medicines','Vitamins','Baby Care','Surgical','Cosmetics'].map(p => (
                  <button key={p} className={`hcp ${p === 'Medicines' ? 'active' : ''}`}
                    onClick={e => { document.querySelectorAll('.hcp').forEach(x => x.classList.remove('active')); e.target.classList.add('active') }}>
                    {p}
                  </button>
                ))}
              </div>
              <textarea className="hc-input" rows="3" placeholder={`Type medicine names...\ne.g. Paracetamol 500mg × 2 strips`} />
              <div className="hc-row">
                <input className="hc-input-sm" type="text" placeholder="Your name" />
                <input className="hc-input-sm" type="tel" placeholder="Phone number" />
              </div>
              <button className="hc-btn" onClick={() => {
                const meds = document.querySelector('.hc-input')?.value
                const name = document.querySelectorAll('.hc-input-sm')[0]?.value
                const phone = document.querySelectorAll('.hc-input-sm')[1]?.value
                if (!meds) { alert('Please enter medicine names'); return }
                const msg = `Hello MedPlus Pharmacy,\n\nMedicine Order:\n${meds}\n\nName: ${name || 'Not provided'}\nPhone: ${phone || 'Not provided'}\n\nPlease confirm availability and price.`
                window.open(`${WA}?text=${encodeURIComponent(msg)}`)
              }}>💬 Send Order via WhatsApp</button>
              <div className="hc-note">📋 Or upload prescription below for exact medicines</div>
            </div>
          </div>

          {/* Floating stats */}
          <div className="float-stat fs1">
            <div className="fs-icon">🚀</div>
            <div><div className="fs-val">2 Hrs</div><div className="fs-label">Delivery</div></div>
          </div>
          <div className="float-stat fs2">
            <div className="fs-icon">⭐</div>
            <div><div className="fs-val">4.9★</div><div className="fs-label">Rating</div></div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="hero-stats sw">
        <div className="hstat"><div className="hstat-n" data-target="3000" data-suffix="+">0+</div><div className="hstat-l">Products</div></div>
        <div className="hstat"><div className="hstat-n" data-target="5000" data-suffix="+">0+</div><div className="hstat-l">Customers</div></div>
        <div className="hstat"><div className="hstat-n" data-target="2" data-suffix="hr">0hr</div><div className="hstat-l">Delivery</div></div>
        <div className="hstat"><div className="hstat-n">24/7</div><div className="hstat-l">Emergency</div></div>
        <div className="hstat"><div className="hstat-n">₹0</div><div className="hstat-l">Delivery above ₹500</div></div>
      </div>
    </section>
  )
}
