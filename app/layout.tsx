import type { Metadata } from 'next';
import { Barlow_Semi_Condensed, DM_Sans } from 'next/font/google';
import './style.css';
import MotionControl from '../components/MotionControl';
const display = Barlow_Semi_Condensed({ subsets: ['latin','latin-ext'], weight: ['500','600','700'], variable: '--display' });
const body = DM_Sans({ subsets: ['latin','latin-ext'], variable: '--body' });
export const metadata: Metadata = { metadataBase: new URL('https://web-boost.pl'), title: 'Web-Boost | Strony, sklepy i aplikacje internetowe', description: 'Projektuję strony, sklepy i aplikacje dla firm z Nowego Sącza i całej Polski.', alternates: { canonical: '/' } };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="pl" className={`${display.variable} ${body.variable}`}><body><MotionControl>{children}</MotionControl></body></html> }
