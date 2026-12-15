import Link from 'next/link';
import { ArrowUpRight, MapPin, Sprout, HeartHandshake, Sun, Droplets } from 'lucide-react';
import { products } from '../lib/data';

export default function Home() {
  return <main>
    <section className="hero">
      <img className="hero-photo" src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=88" alt="Open rural farmland with fields and hills"/>
      <div className="hero-shade"/>
      <div className="hero-content">
        <p className="eyebrow">SULTAN HAMUD · MAKUENI COUNTY · KENYA</p>
        <h1>Rooted in the land.<br/><em>Growing with purpose.</em></h1>
        <p className="hero-copy">A mixed farm bringing together orchard produce and livestock, with a practical approach shaped by the seasons and the land of Ukambani.</p>
        <div className="hero-actions"><Link className="btn btn-gold" href="/farm">Discover the farm <ArrowUpRight size={17}/></Link><Link className="btn btn-outline" href="/products">Explore our enterprises</Link></div>
      </div>
      <div className="hero-note"><span className="note-line"/><span>FARMING IN UKAMBANI</span><b>01 / 06</b></div>
    </section>
    <section className="intro section-wrap">
      <div><p className="eyebrow dark">A LITTLE ABOUT US</p><h2>Good things grow<br/>with <em>care.</em></h2></div>
      <div className="intro-copy"><p>T.M.K Farm is based in Sultan Hamud, Makueni County. Our work brings together fruit growing and animal rearing, with attention to the everyday details that make a farm work: water, feed, soil, housing, health and careful handling.</p><Link className="text-link" href="/farm">Get to know our farm <ArrowUpRight size={16}/></Link></div>
    </section>
    <section className="products-section"><div className="section-wrap">
      <div className="section-heading"><div><p className="eyebrow dark">FROM OUR FARM</p><h2>What we <em>grow & raise</em></h2></div><Link className="text-link" href="/products">View all enterprises <ArrowUpRight size={16}/></Link></div>
      <div className="product-grid">{products.map((p,i)=><Link href={`/products#${p.slug}`} className="product-card" key={p.slug}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/><span>0{i+1}</span></div><div className="product-meta"><small>{p.category}</small><h3>{p.name}</h3><p>{p.intro}</p><b>Explore enterprise <ArrowUpRight size={15}/></b></div></Link>)}</div>
    </div></section>
    <section className="field-note"><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=85" alt="Sunlight over rural farmland"/><div className="field-overlay"/><div className="field-content"><p className="eyebrow">OUR HOME IN MAKUENI</p><h2>Farming shaped<br/>by <em>this land.</em></h2><p>From orchard planning to daily livestock care, our work is guided by the seasons and the resources available on the farm.</p><Link className="btn btn-gold" href="/farm">Take a closer look <ArrowUpRight size={17}/></Link></div></section>
    <section className="values section-wrap">
      <div className="value"><Sprout/><h3>Grounded in nature</h3><p>Working with the land and making thoughtful use of farm resources.</p></div>
      <div className="value"><HeartHandshake/><h3>Care comes first</h3><p>Attentive animal husbandry and careful handling of our produce.</p></div>
      <div className="value"><Droplets/><h3>Water matters</h3><p>Planning for reliable water, drainage and seasonal conditions.</p></div>
      <div className="visit-card"><MapPin/><p className="eyebrow">COME FIND US</p><h3>Sultan Hamud,<br/>Makueni County</h3><a href="https://www.google.com/maps/search/?api=1&query=Sultan+Hamud+Makueni+County" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15}/></a></div>
    </section>
    <section className="home-journal"><div className="section-wrap"><div><p className="eyebrow dark">THE FARM JOURNAL</p><h2>Useful knowledge<br/>from the <em>farm.</em></h2><p>Read practical guides covering crop care, livestock management and the decisions that go into running a mixed farm in Kenya.</p><Link className="btn btn-dark" href="/blog">Visit the journal <ArrowUpRight size={16}/></Link></div><div className="journal-links">{products.slice(0,3).map(p=><Link key={p.slug} href={`/blog/${p.slug}`}><span>{p.category}</span><b>{p.name}</b><ArrowUpRight size={16}/></Link>)}</div></div></section>
  </main>;
}
