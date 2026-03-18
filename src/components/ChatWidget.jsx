import { useState } from 'react'
import './ChatWidget.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
const opts = [
  { icon: '💊', label: 'Order Medicines', msg: 'Hi, I want to order medicines' },
  { icon: '📋', label: 'Upload Prescription', msg: 'Hi, I want to upload my prescription' },
  { icon: '🔍', label: 'Check Availability', msg: 'Hi, I want to check medicine availability' },
  { icon: '🚨', label: 'Emergency Order', msg: 'Hi, I need urgent medicine supply' },
]
export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  return (
    <div className="chat-wrap">
      {open && (
        <div className="chat-box">
          <div className="cb-head">
            <div className="cb-av">💊</div>
            <div>
              <div className="cb-name">MedPlus Pharmacy</div>
              <div className="cb-st"><div className="cb-dot" />Online now · 97424 81884</div>
            </div>
          </div>
          <div className="cb-body">
            <div className="cb-msg">👋 Hello! How can we help you today?<br />We deliver genuine medicines within 2 hours.</div>
            <div className="cb-opts">
              {opts.map(o => (
                <a key={o.label} className="cb-opt" href={`${WA}?text=${encodeURIComponent(o.msg)}`} target="_blank" rel="noreferrer">
                  {o.icon} {o.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
      <button className="chat-btn" onClick={() => setOpen(!open)}>💬</button>
    </div>
  )
}
