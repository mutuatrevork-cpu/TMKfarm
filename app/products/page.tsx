import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { products } from '../../lib/data';

export const metadata = {
  title: 'Farm Products | Pixie Oranges, Kienyeji Chicken, Ducks, Rabbits, Goats & Dorper Sheep | T.M.K Farm',
  description: 'Explore the six farm enterprises at T.M.K Farm in Sultan Hamud, Makueni County. Learn about our orchard and livestock activities and enquire about current availability.'
};

export default function Products() {
  return <main>
    <section className="page-hero">
      <p className="eyebrow">FROM THE ORCHARD & THE FARMYARD</p>
      <h1>What we grow<br/>and <em>raise.</em></h1>
      <p>Explore the six enterprises that shape T.M.K Farm. Each has its own needs, routines and seasonal considerations, all rooted in Sultan Hamud, Makueni County.</p>
    </section>
    <section className="enterprise-list section-wrap">
      {products.map((p, i) => <article className="enterprise-card" id={p.slug} key={p.slug}>
        <div className="enterprise-visual"><img src={p.image} alt={`${p.name} farming at T.M.K Farm`} loading="lazy"/><span>0{i+1} / 06</span></div>
        <div className="enterprise-content">
          <p className="eyebrow dark">{p.category} · {p.tag}</p>
          <h2>{p.name}</h2>
          <p className="enterprise-intro">{p.intro}</p>
          <p>{p.overview}</p>
          <h3>Our practical priorities</h3>
          <ul>{p.practices.map(item => <li key={item}><CheckCircle2 size={16}/>{item}</li>)}</ul>
          <div className="enterprise-facts">{p.facts.map(f => <span key={f}>{f}</span>)}</div>
          <div className="enterprise-actions"><Link className="btn btn-dark" href={`/blog/${p.slug}`}>Read the full guide <ArrowUpRight size={16}/></Link><a className="text-link" href={`https://wa.me/254705277454?text=${encodeURIComponent(`Hello T.M.K Farm, I would like to enquire about ${p.name}.`)}`}>Enquire about {p.name} ↗</a></div>
        </div>
      </article>)}
    </section>
    <section className="plain-band"><div className="section-wrap"><p className="eyebrow dark">SEASONAL AVAILABILITY</p><h2>Ask us what is <em>ready.</em></h2><p>Farm output and livestock availability can change with the season. Contact us directly for current information before making a trip.</p><Link className="btn btn-dark" href="/contact">Contact T.M.K Farm</Link></div></section>
  </main>;
}
