import './Prescription.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
const steps = [
  'Take a clear photo of your prescription',
  'Send it to us on WhatsApp — 97424 81884',
  'Our pharmacist verifies & prepares your order',
  'Medicines delivered to your home within 2 hours',
]
export default function Prescription() {
  return (
    <section id="prescription" className="sect-rx">
      <div className="sw">
        <div className="rx-wrap reveal">
          <div className="rx-left">
            <div className="ey">Upload Prescription</div>
            <div className="sh">Got a Doctor's<br /><span className="g">Prescription?</span></div>
            <p className="sp" style={{ marginBottom: 24 }}>Send us a photo on WhatsApp — our licensed pharmacist will verify and deliver your exact medicines.</p>
            <div className="rx-steps">
              {steps.map((s, i) => (
                <div key={i} className="rxs">
                  <div className="rxs-num">{i + 1}</div>
                  <div className="rxs-text">{s}</div>
                </div>
              ))}
            </div>
            <a className="btn-primary" href={`${WA}?text=Hi, I want to upload my prescription`} target="_blank" rel="noreferrer">📋 Send Prescription Now →</a>
          </div>
          <div className="rx-right">
            <div className="rx-upload" onClick={() => window.open(`${WA}?text=Hi, I want to upload my prescription`)}>
              <div className="rx-pulse-ring" />
              <div className="rx-pulse-ring rx-ring2" />
              <span className="rx-icon">📷</span>
              <div className="rx-title">Upload Prescription</div>
              <div className="rx-sub">Click to send your prescription photo via WhatsApp. Our pharmacist responds within 15 minutes.</div>
              <button className="btn-primary" style={{ margin: '0 auto' }}>📱 Open WhatsApp</button>
              <div className="rx-formats">Accepts: Photos, PDF, Scanned copies</div>
            </div>
            <div className="rx-badge">
              <span>🔒</span>
              <div>
                <div className="rxb-title">100% Private & Secure</div>
                <div className="rxb-sub">Your prescription is confidential</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
