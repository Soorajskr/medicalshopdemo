import './ServicesStrip.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
const svcs = [
  { icon:'🏠', title:'Home Delivery', desc:'Order via WhatsApp and get medicines delivered within 2 hours anywhere in Payyanur.' },
  { icon:'📋', title:'Prescription Service', desc:'Upload your prescription photo on WhatsApp — we prepare and deliver the exact medicines.' },
  { icon:'🔔', title:'Refill Reminder', desc:'Subscribe to medicine refill reminders — never run out of your regular medicines again.' },
  { icon:'💬', title:'Pharmacist Advice', desc:'Chat with our licensed pharmacist on WhatsApp for medicine queries and guidance.' },
]
export default function ServicesStrip() {
  return (
    <div id="services" className="services-strip">
      <div className="ss-inner sw">
        <div className="ss-header reveal">
          <div className="ey">Our Services</div>
          <div className="sh">More Than Just <span className="g">Medicine</span></div>
        </div>
        <div className="ss-grid">
          {svcs.map((s, i) => (
            <div key={s.title} className={`ss-card reveal d${i + 1}`}>
              <div className="ss-icon-wrap"><span className="ss-icon">{s.icon}</span></div>
              <div className="ss-title">{s.title}</div>
              <div className="ss-desc">{s.desc}</div>
              <button className="ss-btn" onClick={() => window.open(`${WA}?text=Hi, I want to know about ${s.title}`)}>Learn More →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
