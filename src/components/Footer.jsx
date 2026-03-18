import './Footer.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
export default function Footer() {
  return (
    <footer>
      <div className="sw">
        <div className="foot-grid">
          <div>
            <div className="foot-brand">
              <div className="foot-logo">💊</div>
              <span>MedPlus Pharmacy</span>
            </div>
            <p className="foot-desc">Your trusted pharmacy in Payyanur since 2005. Genuine medicines, fast delivery, expert pharmacist advice — all via WhatsApp.</p>
            <div className="foot-phones">
              <a href={`tel:+91${PHONE}`}>📞 97424 81884</a>
              <a href={`${WA}?text=Hi, I want to order medicines`} target="_blank" rel="noreferrer">💬 WhatsApp: 97424 81884</a>
            </div>
          </div>
          <div className="foot-col">
            <h4>Products</h4>
            <a href="#">Prescription Meds</a>
            <a href="#">OTC Medicines</a>
            <a href="#">Vitamins & Supplements</a>
            <a href="#">Baby Care</a>
            <a href="#">Surgical Items</a>
          </div>
          <div className="foot-col">
            <h4>Services</h4>
            <a href="#">Home Delivery</a>
            <a href="#">Prescription Upload</a>
            <a href="#">Refill Reminder</a>
            <a href="#">Pharmacist Advice</a>
            <a href="#">Emergency Supply</a>
          </div>
          <div className="foot-col">
            <h4>Contact</h4>
            <a href={`tel:+91${PHONE}`}>📞 97424 81884</a>
            <a href={`${WA}`} target="_blank" rel="noreferrer">💬 WhatsApp</a>
            <a href="#">📍 Payyanur, Kannur</a>
            <a href="#">🕐 8AM – 10PM Daily</a>
            <a href="#">🚨 Emergency 24hr</a>
          </div>
        </div>
        <div className="foot-bottom">
          <p>© 2026 <strong>MedPlus Pharmacy</strong> · Payyanur, Kannur — 670307</p>
          <p className="foot-credit">Website by cheershop.in</p>
        </div>
      </div>
    </footer>
  )
}
