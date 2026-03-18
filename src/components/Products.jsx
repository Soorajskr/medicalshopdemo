import './Products.css'
const PHONE = '9742481884'
const WA = `https://wa.me/91${PHONE}`
const prods = [
  { icon:'💊', badge:'OTC', badgeCls:'otc', brand:'Cipla', name:'Paracetamol 500mg', desc:'Fever & pain relief. 10 tabs per strip.', price:'₹18', oldPrice:null },
  { icon:'🔴', badge:'Rx', badgeCls:'rx', brand:'Sun Pharma', name:'Metformin 500mg', desc:'Type 2 diabetes management.', price:'₹52', oldPrice:'₹65' },
  { icon:'🌿', badge:'New', badgeCls:'new', brand:'Abbott', name:'Vitamin D3 + K2', desc:'Bone health & immunity. 60 softgels.', price:'₹460', oldPrice:'₹580' },
  { icon:'💪', badge:'20% Off', badgeCls:'sale', brand:'Himalaya', name:'Ashwagandha Tabs', desc:'Stress relief & energy. 60 tablets.', price:'₹192', oldPrice:'₹240' },
  { icon:'🧪', badge:'OTC', badgeCls:'otc', brand:'Pfizer', name:'Cetrizine 10mg', desc:'Allergy relief, sneezing, rash.', price:'₹22', oldPrice:null },
  { icon:'💪', badge:'New', badgeCls:'new', brand:'Mankind', name:'Omega-3 Fish Oil', desc:'Heart health 1000mg. 60 capsules.', price:'₹349', oldPrice:'₹420' },
  { icon:'🍼', badge:'OTC', badgeCls:'otc', brand:"Johnson's", name:'Baby Powder 200g', desc:'Gentle care, dermatologist tested.', price:'₹165', oldPrice:null },
  { icon:'🩹', badge:'OTC', badgeCls:'otc', brand:'3M', name:'Micropore Tape', desc:'Surgical dressing tape. 9.1m roll.', price:'₹85', oldPrice:null },
]
const tabs = ['All','Pain Relief','Cold & Fever','Vitamins','Diabetic Care']
export default function Products() {
  return (
    <section id="products" className="sect-products">
      <div className="sw">
        <div className="reveal">
          <div className="ey">Popular Products</div>
          <div className="sh">Top Selling <span className="g">Medicines</span></div>
          <p className="sp">All genuine, licensed medicines at the best prices.</p>
        </div>
        <div className="prod-tabs">
          {tabs.map((t, i) => (
            <button key={t} className={`ptab${i === 0 ? ' active' : ''}`}
              onClick={e => { document.querySelectorAll('.ptab').forEach(x => x.classList.remove('active')); e.target.classList.add('active') }}>{t}</button>
          ))}
        </div>
        <div className="prod-grid">
          {prods.map(p => (
            <div key={p.name} className="pc reveal">
              <div className="pc-img">
                {p.icon}
                <span className={`pc-badge ${p.badgeCls}`}>{p.badge}</span>
              </div>
              <div className="pc-body">
                <div className="pc-brand">{p.brand}</div>
                <div className="pc-name">{p.name}</div>
                <div className="pc-desc">{p.desc}</div>
                <div className="pc-footer">
                  <div className="pc-price">{p.oldPrice && <span>{p.oldPrice}</span>}{p.price}</div>
                  <button className="pc-btn" onClick={() => window.open(`${WA}?text=${encodeURIComponent(`Hello MedPlus Pharmacy,\n\nI want to order:\n${p.name} - ${p.brand}\n\nPlease confirm availability and price.`)}`)}>🛒 Order</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center',marginTop:40}}>
          <a className="btn-primary" href={`${WA}?text=Hi, I want to see the full product list`} target="_blank" rel="noreferrer">View All Products →</a>
        </div>
      </div>
    </section>
  )
}
