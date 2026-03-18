import './Ticker.css'
const items = ['Free Delivery above ₹500','Prescription Upload via WhatsApp','Genuine Medicines 100%','Licensed Pharmacist on Duty','Emergency 24hr Service','Home Delivery in 2 Hours','Call 97424 81884 to Order','3000+ Products in Stock']
export default function Ticker() {
  const d = [...items, ...items]
  return (
    <div className="ticker">
      <div className="ticker-label">🔴 LIVE</div>
      <div className="ticker-track">
        <div className="tw">{d.map((t, i) => <span className="ti" key={i}><strong>{t.split(' ')[0]}</strong> {t.slice(t.indexOf(' ') + 1)} <span className="td" /></span>)}</div>
      </div>
    </div>
  )
}
