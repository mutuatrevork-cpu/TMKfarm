import type { Metadata } from 'next';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  metadataBase: new URL('https://tmkfarm.vercel.app'),
  title: { default: 'T.M.K Farm | Sultan Hamud, Makueni County', template: '%s | T.M.K Farm' },
  description: 'Explore Pixie oranges, Kienyeji chicken, ducks, rabbits, Kenyan mbuzi and Dorper sheep at T.M.K Farm in Sultan Hamud, Makueni County, Kenya.',
  keywords: ['T.M.K Farm','Sultan Hamud farm','Makueni farming','Pixie oranges Kenya','Kienyeji chicken','duck farming','rabbit farming','Kenyan goats','Dorper sheep'],
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', locale: 'en_KE', siteName: 'T.M.K Farm', title: 'T.M.K Farm | Sultan Hamud, Makueni County', description: 'A mixed farm bringing together orchard produce and livestock in Ukambani.' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header/>{children}<Footer/><a className="whatsapp-float" href="https://wa.me/254705277454" target="_blank" rel="noreferrer" aria-label="Chat with T.M.K Farm on WhatsApp"><MessageCircle size={27} strokeWidth={2.2}/></a></body></html>;
}
