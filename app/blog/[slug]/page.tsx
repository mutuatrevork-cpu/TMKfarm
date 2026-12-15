import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { products } from '../../../lib/data';

export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = products.find(x => x.slug === params.slug);
  if (!p) return { title: 'Article not found | T.M.K Farm' };
  return {
    title: `${p.name} in Kenya | ${p.category} in Makueni | T.M.K Farm`,
    description: p.intro, keywords: p.keywords,
    openGraph: { title: `${p.name} in Kenya | T.M.K Farm`, description: p.intro, images: [{ url: p.image, alt: p.name }] },
    alternates: { canonical: `https://tmkfarm.vercel.app/blog/${p.slug}` }
  };
}

export default function Article({ params }: { params: { slug: string } }) {
  const p = products.find(x => x.slug === params.slug);
  if (!p) notFound();
  const structuredData = {
    "@context": "https://schema.org", "@type": "Article",
    headline: `${p.name} in Kenya | T.M.K Farm`, description: p.intro, image: p.image,
    author: { "@type": "Organization", name: "T.M.K Farm" },
    publisher: { "@type": "Organization", name: "T.M.K Farm" },
    mainEntityOfPage: `https://tmkfarm.vercel.app/blog/${p.slug}`, about: p.keywords
  };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}/>
    <section className="article-head"><p className="eyebrow dark">T.M.K FARM JOURNAL · {p.category.toUpperCase()}</p><h1>{p.name}: <em>farming in Makueni.</em></h1><p>{p.intro}</p></section>
    <article className="article-body">
      <img className="article-image" src={p.image} alt={`${p.name} farming at T.M.K Farm, Sultan Hamud`} />
      <p className="article-lead">{p.overview}</p><p>{p.body}</p>
      <div className="article-toc"><b>In this guide</b><ol>{p.sections.map(([heading])=><li key={heading}><a href={`#${heading.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`}>{heading}</a></li>)}</ol></div>
      {p.sections.map(([heading,copy])=><section id={heading.toLowerCase().replace(/[^a-z0-9]+/g,'-')} key={heading}><h2>{heading}</h2><p>{copy}</p></section>)}
      <section className="article-checklist"><h2>Practical management checklist</h2><ul>{p.practices.map(item=><li key={item}><CheckCircle2 size={17}/>{item}</li>)}</ul></section>
      <p>T.M.K Farm is based in Sultan Hamud, Makueni County, Kenya. This guide provides general farm information; local conditions differ, so consult a qualified agricultural or animal-health professional for advice specific to your farm.</p>
      <div className="article-contact"><p className="eyebrow dark">T.M.K FARM · SULTAN HAMUD</p><h3>Enquire about {p.name.toLowerCase()}.</h3><p>{p.enquiries} Contact us to confirm availability before travelling.</p><a className="btn btn-dark" href={`https://wa.me/254705277454?text=${encodeURIComponent(`Hello T.M.K Farm, I would like to enquire about ${p.name}.`)}`} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16}/></a></div>
      <Link className="text-link" href="/blog">← Back to the farm journal</Link>
    </article>
  </main>;
}
