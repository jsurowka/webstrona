import type { Metadata } from 'next';
import { IconArrowUpRight, IconBrowser, IconCode, IconChartBar, IconSettings } from '@tabler/icons-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import { ServiceLabel, ServiceDecoration } from '../../components/ServiceShared';
import '../strony-internetowe-dla-firm/service.css';
import '../strony-www/category.css';
export const metadata: Metadata = { title:'Usługi | Web-Boost', description:'Poznaj usługi tworzenia stron, aplikacji oraz pozycjonowania i analityki Web-Boost.', alternates:{canonical:'/uslugi'} };
const categories = [{title:'Strony WWW',description:'Strony firmowe, sklepy i indywidualne projekty dopasowane do Twoich potrzeb.',href:'/strony-www',icon:IconBrowser},{title:'Aplikacje i systemy',description:'Aplikacje webowe, systemy biznesowe i automatyzacje.',href:'/aplikacje',icon:IconCode},{title:'Pozycjonowanie i analityka',description:'Rozwój widoczności, treści i pomiar skuteczności strony.',href:'/pozycjonowanie',icon:IconChartBar},{title:'Opieka techniczna',description:'Porozmawiajmy o utrzymaniu, aktualizacjach i rozwoju Twojej strony.',href:'/kontakt?pakiet=Opieka%20techniczna#formularz',icon:IconSettings,cta:'Zapytaj o opiekę'}];
export default function ServicesPage(){return <><a className="skip" href="#main">Przejdź do treści</a><Navigation/><main id="main" className="firm-page"><section className="firm-section website-category"><ServiceDecoration/><div className="firm-wrap"><ServiceLabel>Usługi</ServiceLabel><h1>Rozwiązania dla <span>Twojej firmy.</span></h1><p className="website-category-intro">Poznaj usługi dopasowane do Twoich celów — od strony i aplikacji po rozwój widoczności w sieci.</p><div className="website-category-grid">{categories.map(({title,description,href,icon:Icon,cta})=><article key={href}><Icon size={38} stroke={1.4} aria-hidden="true"/><h2>{title}</h2><p>{description}</p><a className="firm-outline" href={href}>{cta ?? 'Poznaj usługi'} <IconArrowUpRight size={18} aria-hidden="true"/></a></article>)}</div></div></section><Contact/></main><Footer/></>}
