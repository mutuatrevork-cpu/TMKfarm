import { MapPin, Phone, MessageCircle, Mail } from 'lucide-react';

export const metadata = {
  title: 'Contact T.M.K Farm | Sultan Hamud, Makueni County',
  description: 'Contact T.M.K Farm by phone, WhatsApp or email for farm product enquiries, seasonal availability and visit arrangements.'
};

export default function Contact() {
  return <main>
    <section className="page-hero"><p className="eyebrow">LET'S TALK</p><h1>Get in <em>touch.</em></h1><p>Ask us about farm enterprises, seasonal availability, product enquiries or arranging a visit to T.M.K Farm.</p></section>
    <section className="contact-layout section-wrap">
      <div className="contact-details">
        <div><MapPin/><small>FIND THE FARM</small><h2>Sultan Hamud,<br/>Makueni County</h2><a href="https://www.google.com/maps/search/?api=1&query=Sultan+Hamud+Makueni+County" target="_blank" rel="noreferrer">Open directions ↗</a></div>
        <div><Phone/><small>CALL US</small><h2>0705 277 454</h2><a href="tel:+254705277454">Call T.M.K Farm ↗</a></div>
        <div><MessageCircle/><small>WHATSAPP</small><h2>Chat with us</h2><a href="https://wa.me/254705277454" target="_blank" rel="noreferrer">Start a conversation ↗</a></div>
        <div><Mail/><small>EMAIL</small><h2>travismutua@gmail.com</h2><a href="mailto:travismutua@gmail.com">Send an email ↗</a></div>
      </div>
      <div className="contact-photo"><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85" alt="Farm landscape"/><div><p className="eyebrow">T.M.K FARM</p><h2>Rooted in<br/><em>Sultan Hamud.</em></h2></div></div>
    </section>
    <section className="contact-note section-wrap"><h2>Planning a farm visit?</h2><p>Please contact us in advance to discuss the purpose of your visit and confirm availability. Farm activities and products may vary by season.</p></section>
  </main>;
}
