import './Categories.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
const cats = [
  { icon:'💊', name:'Prescription', sub:'Rx Medicines', color:'#FF5252', bg:'rgba(255,82,82,0.08)', msg:'I need prescription medicines' },
  { icon:'🩺', name:'OTC Medicines', sub:'No Rx Needed', color:'#00C07A', bg:'rgba(0,192,122,0.08)', msg:'I need OTC medicines' },
  { icon:'💪', name:'Vitamins', sub:'Supplements', color:'#448AFF', bg:'rgba(68,138,255,0.08)', msg:'I need vitamins and supplements' },
  { icon:'🍼', name:'Baby Care', sub:'Diapers & More', color:'#FFB300', bg:'rgba(255,179,0,0.08)', msg:'I need baby care products' },
  { icon:'🩹', name:'Surgical', sub:'First Aid', color:'#00BFA5', bg:'rgba(0,191,165,0.08)', msg:'I need surgical products' },
  { icon:'🧴', name:'Personal Care', sub:'Wellness', color:'#7C4DFF', bg:'rgba(124,77,255,0.08)', msg:'I need personal care products' },
]
export default function Categories() {
  return (
    <section id="categories" className="sect-cats">
      <div className="sw">
        <div className="reveal" style={{textAlign:'center',marginBottom:52}}>
          <div className="ey" style={{justifyContent:'center'}}>Shop by Category</div>
          <div className="sh" style={{textAlign:'center'}}>Everything for Your <span className="g">Health</span></div>
          <p className="sp" style={{textAlign:'center',margin:'0 auto'}}>Click any category to order directly via WhatsApp</p>
        </div>
        <div className="cats-grid">
          {cats.map(c => (
            <div key={c.name} className="cat-card reveal"
              style={{'--cc':c.color,'--cb':c.bg}}
              onClick={() => window.open(`${WA}?text=Hi, ${c.msg}`)}>
              <div className="cat-icon-wrap"><span className="cat-icon">{c.icon}</span></div>
              <div className="cat-name">{c.name}</div>
              <div className="cat-sub">{c.sub}</div>
              <div className="cat-arrow">→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
