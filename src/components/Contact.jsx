import { useRef } from 'react'
import './Contact.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
const info = [
  { icon: '📍', label: 'Address', value: 'MedPlus Pharmacy\nMain Road, Near Bus Stand\nPayyanur, Kannur — 670307' },
  { icon: '📞', label: 'Phone & WhatsApp', value: '97424 81884', href: `tel:+91${PHONE}` },
  { icon: '🕐', label: 'Store Hours', value: 'Mon–Sat: 8AM–10PM · Sun: 9AM–9PM\nEmergency: 24hr Available' },
  { icon: '🚀', label: 'Home Delivery', value: 'Within 2 hours · Free above ₹500\nPayyanur & surrounding areas' },
]
export default function Contact() {
  const nameRef = useRef(); const phoneRef = useRef()
  const typeRef = useRef(); const msgRef = useRef()
  const send = () => {
    const n = nameRef.current?.value; const p = phoneRef.current?.value
    if (!n || !p) { alert('Please fill name and phone'); return }
    const t = typeRef.current?.value; const m = msgRef.current?.value
    window.open(`${WA}?text=${encodeURIComponent(`Hello MedPlus Pharmacy,\nName: ${n}\nPhone: ${p}\nEnquiry: ${t}\n\n${m || ''}`)}`)
  }
  return (
    <section id="contact" className="sect-contact">
      <div className="sw">
        <div className="reveal"><div className="ey">Find Us</div><div className="sh">Visit or <span className="g">Order Online</span></div></div>
        <div className="contact-grid">
          <div className="reveal-l">
            {info.map(i => (
              <div key={i.label} className="ci">
                <div className="ci-icon">{i.icon}</div>
                <div>
                  <div className="ci-label">{i.label}</div>
                  <div className="ci-val">
                    {i.href ? <a href={i.href}>{i.value}</a>
                      : i.value.split('\n').map((l, idx) => <span key={idx}>{l}{idx < i.value.split('\n').length - 1 && <br />}</span>)}
                  </div>
                </div>
              </div>
            ))}
            <a className="btn-primary" href={`${WA}?text=Hi, I want to order medicines`} target="_blank" rel="noreferrer" style={{ marginTop: 16, width: 'fit-content', display: 'inline-flex' }}>💊 Order on WhatsApp</a>
            <div className="map-box">
              <span style={{ fontSize: 28 }}>🗺️</span>
              <span>Payyanur, Kannur — 670307</span>
              <a href="https://maps.google.com/?q=Payyanur+Kannur+Kerala" target="_blank" rel="noreferrer">Get Directions ↗</a>
            </div>
          </div>
          <div className="cform reveal-r">
            <div className="cf-title">Quick Enquiry</div>
            <div className="cf-sub">We'll respond within 15 minutes</div>
            <div className="fg"><label>Name</label><input ref={nameRef} type="text" placeholder="Your name" /></div>
            <div className="fg"><label>Phone</label><input ref={phoneRef} type="tel" placeholder="97424 81884" /></div>
            <div className="fg"><label>Enquiry Type</label>
              <select ref={typeRef}>
                <option>Medicine Availability</option>
                <option>Price Enquiry</option>
                <option>Prescription Upload</option>
                <option>Home Delivery</option>
                <option>General Query</option>
              </select>
            </div>
            <div className="fg"><label>Message</label><textarea ref={msgRef} placeholder="Type your query or medicine names here..." /></div>
            <button className="btn-submit" onClick={send}>💬 Send via WhatsApp</button>
          </div>
        </div>
      </div>
    </section>
  )
}
