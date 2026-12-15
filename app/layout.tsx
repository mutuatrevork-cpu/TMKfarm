import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MessageCircle } from 'lucide-react';
export const metadata: Metadata = {
  title: 'T.M.K Farm | Sultan Hamud, Makueni',
  description: 'Pixie oranges, poultry, rabbits, goats and sheep from Sultan Hamud, Makueni County.',
  icons: { icon: '/favicon.svg' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /><a className="whatsapp-float" href="https://wa.me/254705277454" target="_blank" rel="noreferrer" aria-label="Chat with T.M.K Farm on WhatsApp"><MessageCircle size={27} strokeWidth={2.2}/></a></body></html>;
}
