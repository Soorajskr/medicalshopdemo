import { useState } from 'react'
import './Navbar.css'

const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scroll = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }

  return (
    <>
      {/* Topbar */}
      <div className="topbar">
        <div className="tb-left">
          <span>📞 97424 81884</span>
          <span>🕐 8AM–10PM · Emergency 24hr</span>
          <span>📍 Payyanur, Kannur</span>
        </div>
        <div className="tb-right">
          <a className="tb-btn" href={`${WA}?text=Hi, I want to upload my prescription`} target="_blank" rel="noreferrer">📋 Upload Prescription</a>
          <a className="tb-btn" href={`tel:+91${PHONE}`}>📞 Call Now</a>
        </div>
      </div>

      <nav id="main-nav">
        <a className="nav-brand" href="#">
          <div className="nav-logo">💊</div>
          <div>
            <div className="nav-name">MedPlus Pharmacy</div>
            <div className="nav-sub">Payyanur, Kannur</div>
          </div>
        </a>
        <div className="nav-search">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search medicines, vitamins, health products..." />
        </div>
        <div className="nav-links">
          <button onClick={() => scroll('categories')}>Products</button>
          <button onClick={() => scroll('prescription')}>Prescription</button>
          <button onClick={() => scroll('services')}>Services</button>
          <button onClick={() => scroll('contact')}>Contact</button>
        </div>
        <a className="nav-cta" href={`${WA}?text=Hi, I want to order medicines`} target="_blank" rel="noreferrer">💊 Order Now</a>
        <button className="ham" onClick={() => setOpen(!open)}><span /><span /><span /></button>
      </nav>

      {open && (
        <div className="mob-menu">
          <button onClick={() => scroll('categories')}>Products</button>
          <button onClick={() => scroll('prescription')}>Prescription</button>
          <button onClick={() => scroll('services')}>Services</button>
          <button onClick={() => scroll('contact')}>Contact</button>
          <a href={`tel:+91${PHONE}`}>📞 97424 81884</a>
          <a href={`${WA}?text=Hi, I want to order medicines`} target="_blank" rel="noreferrer" style={{color:'#25D366'}}>💬 WhatsApp Order</a>
        </div>
      )}
    </>
  )
}
