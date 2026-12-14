import type { Metadata } from 'next';
import { IconChevronRight } from '@tabler/icons-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import { ServiceLabel, ServiceDecoration } from '../../components/ServiceShared';
import '../strony-internetowe-dla-firm/service.css';
import './kontakt.css';

export const metadata: Metadata = { title:'Kontakt | Web-Boost', description:'Skontaktuj się z Jakubem Surówką z Web-Boost. Porozmawiajmy o stronie internetowej, aplikacji lub rozwoju Twojej firmy w sieci.', alternates:{canonical:'/kontakt'} };
export default function ContactPage() {
 const schema = {'@context':'https://schema.org','@graph':[{'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Strona główna',item:'https://web-boost.pl/'},{'@type':'ListItem',position:2,name:'Kontakt',item:'https://web-boost.pl/kontakt'}]},{'@type':'ContactPage','name':'Kontakt — Web-Boost','url':'https://web-boost.pl/kontakt','about':{'@type':'Organization','name':'Web-Boost','url':'https://web-boost.pl/','email':'oferta@web-boost.pl','telephone':'+48 506 699 770','founder':{'@type':'Person','name':'Jakub Surówka'}}}]};
 return <><a className="skip" href="#main">Przejdź do treści</a><Navigation/><main id="main" className="firm-page contact-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/><nav className="firm-wrap service-breadcrumb" aria-label="Ścieżka nawigacyjna"><ol><li><a href="/">Strona główna</a></li><li><IconChevronRight size={15} aria-hidden="true"/><span aria-current="page">Kontakt</span></li></ol></nav><section className="firm-section contact-page-hero"><ServiceDecoration/><div className="firm-wrap"><ServiceLabel>Kontakt</ServiceLabel><h1>Dobry projekt zaczyna się od <span>rozmowy.</span></h1><p>Masz pomysł lub pytanie? Napisz do mnie, a wspólnie znajdziemy kierunek dla Twojego projektu.</p></div></section><Contact/></main><Footer/></>;
}
