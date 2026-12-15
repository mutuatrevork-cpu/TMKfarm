import Link from 'next/link';
import { ArrowUpRight, Sprout, Droplets, HeartHandshake, MapPin } from 'lucide-react';
import { products } from '../../lib/data';

export const metadata = {
  title: 'About T.M.K Farm | Sultan Hamud, Makueni County',
  description: 'Get to know T.M.K Farm, a mixed farming project in Sultan Hamud, Makueni County, bringing together citrus and livestock enterprises.'
};

export default function Farm() {
  return <main>
    <section className="page-hero">
      <p className="eyebrow">OUR PLACE · OUR PRACTICE</p>
      <h1>A working farm,<br/><em>rooted in Ukambani.</em></h1>
      <p>T.M.K Farm is based in Sultan Hamud, Makueni County. Our farm brings together orchard production and livestock enterprises shaped by local seasons and practical farm management.</p>
    </section>
    <section className="farm-story section-wrap">
      <div className="farm-story-image"><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500&q=85" alt="Agricultural land and fields"/></div>
      <div className="farm-story-copy">
        <p className="eyebrow dark">THE FARM</p><h2>Land, seasons<br/>and <em>good care.</em></h2>
        <p>Our approach is grounded in a simple principle: plan each enterprise around the resources it needs and manage it consistently. Fruit trees require long-term attention to soil, water and harvest handling. Livestock require suitable housing, feed, clean water and daily observation.</p>
        <p>Keeping different enterprises on one farm creates opportunities to learn and make thoughtful use of land and farm resources. It also means planning carefully so that animal welfare, crop health and the farm's water supply are never treated as afterthoughts.</p>
        <p>We are proud to be based in Sultan Hamud and to be part of the wider Makueni farming community.</p>
        <Link href="/products" className="text-link">Explore our enterprises <ArrowUpRight size={16}/></Link>
      </div>
    </section>
    <section className="farm-principles"><div className="section-wrap">
      <div className="section-heading"><div><p className="eyebrow dark">HOW WE THINK ABOUT FARMING</p><h2>Practical by <em>design.</em></h2></div></div>
      <div className="principle-grid">
        <article><Sprout/><h3>Work with the land</h3><p>Plan orchard and livestock activities around soil, seasonal rainfall, available forage and the limits of the farm's resources.</p></article>
        <article><Droplets/><h3>Plan water carefully</h3><p>Reliable water access matters to both crops and animals. Water use, storage, drainage and dry-season planning are part of enterprise management.</p></article>
        <article><HeartHandshake/><h3>Care is daily work</h3><p>Clean housing, good handling, observation, records and timely professional advice help keep farm routines consistent.</p></article>
        <article><MapPin/><h3>Rooted in Makueni</h3><p>Our farm is located in Sultan Hamud. Our information and enquiries are connected to the realities of farming in this part of Kenya.</p></article>
      </div>
    </div></section>
    <section className="farm-enterprises section-wrap">
      <p className="eyebrow dark">THE ENTERPRISES</p><h2>Six parts of one <em>farm.</em></h2>
      <div className="farm-enterprise-links">{products.map(p=><Link key={p.slug} href={`/products#${p.slug}`}><span>{p.category}</span><b>{p.name}</b><ArrowUpRight size={17}/></Link>)}</div>
    </section>
    <section className="plain-band"><div className="section-wrap"><p className="eyebrow dark">COME FIND US</p><h2>Sultan Hamud, <em>Makueni.</em></h2><p>For product enquiries, availability and visit arrangements, please contact us before travelling.</p><Link className="btn btn-dark" href="/contact">Get in touch</Link></div></section>
  </main>;
}
