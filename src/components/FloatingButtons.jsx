import { useState, useEffect } from 'react'
import './FloatingButtons.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
export default function FloatingButtons() {
  const [showBtt, setShowBtt] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowBtt(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <div className="floats">
        <a className="fb-call" href={`tel:+91${PHONE}`}>📞 97424 81884</a>
        <a className="fb-wa" href={`${WA}?text=Hi, I want to order medicines`} target="_blank" rel="noreferrer">💊 Order Now</a>
      </div>
      {showBtt && <button className="btt" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}
    </>
  )
}
