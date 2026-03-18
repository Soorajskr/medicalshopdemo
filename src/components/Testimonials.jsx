import './Testimonials.css'
const reviews = [
  { stars: 5, text: '"Ordered medicines at 9PM and they delivered within 90 minutes. Amazing! Medicines are always genuine and affordable."', name: 'Ramesh K.', loc: 'Payyanur', avatar: '👨' },
  { stars: 5, text: '"Sent my prescription photo on WhatsApp and within 10 minutes they confirmed and dispatched. Pharmacist is very helpful."', name: 'Sunitha M.', loc: 'Kannur', avatar: '👩' },
  { stars: 5, text: '"Best pharmacy in Payyanur. All medicines in stock, best prices, and the refill reminder service is so convenient."', name: 'Arun P.', loc: 'Payyanur', avatar: '👨' },
]
export default function Testimonials() {
  return (
    <section className="sect-test">
      <div className="sw">
        <div className="reveal" style={{ marginBottom: 48 }}>
          <div className="ey">Customer Reviews</div>
          <div className="sh">What Our Customers <span className="g">Say</span></div>
        </div>
        <div className="test-grid">
          {reviews.map((r, i) => (
            <div key={i} className={`tc reveal d${i + 1}`}>
              <div className="tc-stars">{'★'.repeat(r.stars)}</div>
              <div className="tc-text">{r.text}</div>
              <div className="tc-name">
                <div className="tc-avatar">{r.avatar}</div>
                <div>
                  <div className="tc-nm">{r.name}</div>
                  <div className="tc-loc">{r.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
