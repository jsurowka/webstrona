import type { Metadata } from 'next';
import { IconArrowUpRight, IconChevronRight } from '@tabler/icons-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import { ServiceLabel, ServiceDecoration } from '../../components/ServiceShared';
import { projects } from './projects';
import ProjectGrid from './ProjectGrid';
import '../strony-internetowe-dla-firm/service.css';
import './portfolio-page.css';
export const metadata: Metadata = { title:'Portfolio – strony i aplikacje | Web-Boost', description:'Poznaj realizacje Web-Boost: strony internetowe, aplikacje webowe oraz wyraźnie oznaczone projekty koncepcyjne.', alternates:{canonical:'/portfolio'} };
export default function PortfolioPage() {
 const schema = {'@context':'https://schema.org','@graph':[{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Strona główna',item:'https://web-boost.pl/'},{'@type':'ListItem',position:2,name:'Portfolio',item:'https://web-boost.pl/portfolio'}]},{'@type':'CollectionPage',name:'Portfolio Web-Boost',url:'https://web-boost.pl/portfolio',description:'Realizacje stron i aplikacji oraz projekty koncepcyjne Web-Boost.',mainEntity:{'@type':'ItemList',itemListElement:projects.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:p.url}))}}]};
 return <><a className="skip" href="#main">Przejdź do treści</a><Navigation/><main id="main" className="firm-page work-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><nav className="firm-wrap service-breadcrumb" aria-label="Ścieżka nawigacyjna"><ol><li><a href="/">Strona główna</a></li><li><IconChevronRight size={15} aria-hidden="true"/><span aria-current="page">Portfolio</span></li></ol></nav><section className="firm-section work-section"><ServiceDecoration/><div className="firm-wrap"><div className="work-heading"><div><ServiceLabel>Portfolio</ServiceLabel><h1>Pomysły, które nabrały <span>kształtu.</span></h1><p>Poznaj strony i aplikacje stworzone przez Web-Boost oraz projekty koncepcyjne, które pokazują moje podejście do projektowania.</p></div><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a></div><div className="work-intro"><span>Wybrane projekty</span><p>Projekty koncepcyjne i prototypy są oznaczone osobno — nie stanowią komercyjnych wdrożeń dla klientów.</p></div><ProjectGrid/></div></section><Contact/></main><Footer/></>;
}
