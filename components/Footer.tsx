import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return <footer className="footer">
    <div className="footer-main">
      <div><Link href="/" className="footer-brand">T.M.K <span>FARM</span></Link><p>Growing and rearing with care in Sultan Hamud, Makueni County, Kenya.</p><p className="footer-location"><MapPin size={14}/> Sultan Hamud, Makueni County</p></div>
      <div><b>Explore</b><Link href="/farm">Our farm</Link><Link href="/products">Farm products</Link><Link href="/blog">Farm journal</Link><Link href="/contact">Contact</Link></div>
      <div><b>Get in touch</b><a href="tel:+254705277454"><Phone size={14}/> 0705 277 454</a><a href="https://wa.me/254705277454" target="_blank" rel="noreferrer">WhatsApp us</a><a href="mailto:travismutua@gmail.com"><Mail size={14}/> travismutua@gmail.com</a></div>
    </div>
    <div className="copyright">© {new Date().getFullYear()} T.M.K Farm. Sultan Hamud, Kenya.</div>
  </footer>;
}
