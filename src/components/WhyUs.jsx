import './WhyUs.css'
const reasons = [
  { icon:'✅', title:'100% Genuine Medicines', desc:'Every medicine sourced directly from licensed distributors. No duplicates, no expired stock — ever.' },
  { icon:'🚀', title:'2-Hour Home Delivery', desc:'Order via WhatsApp and receive your medicines at home within 2 hours anywhere in Payyanur.' },
  { icon:'💰', title:'Best Prices Guaranteed', desc:'We match or beat any local pharmacy price. Free delivery on orders above ₹500.' },
  { icon:'🔒', title:'Licensed Pharmacist', desc:'All prescriptions verified and dispensed by a qualified, registered pharmacist on duty.' },
  { icon:'🕐', title:'Open 8AM – 10PM', desc:'Long hours so you never have to worry about running out of medicines. Emergency 24hr.' },
  { icon:'📦', title:'3000+ Products', desc:'Medicines, vitamins, baby care, cosmetics, surgical items, health devices — all in stock.' },
]
export default function WhyUs() {
  return (
    <section className="sect-why">
      <div className="sw">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="ey" style={{ justifyContent: 'center' }}>Why Choose Us</div>
          <div className="sh" style={{ textAlign: 'center' }}>Payyanur's Most <span className="g">Trusted</span> Pharmacy</div>
          <p className="sp" style={{ textAlign: 'center', margin: '0 auto' }}>Serving Payyanur with genuine medicines and exceptional service since 2005.</p>
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={r.title} className={`wc reveal d${(i % 3) + 1}`}>
              <div className="wc-icon-wrap">{r.icon}</div>
              <div className="wc-title">{r.title}</div>
              <div className="wc-desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
