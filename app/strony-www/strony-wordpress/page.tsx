import type { Metadata } from 'next';
import Image from 'next/image';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBrandWordpress, IconBrowser, IconCircleCheck, IconCode, IconDeviceMobile, IconEdit, IconFileText, IconKey, IconLayoutGrid, IconMessageCircle, IconPalette, IconPhoto, IconPlus, IconRocket, IconSearch, IconSettings, IconShieldCheck, IconSitemap } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './wordpress.css';

export const metadata: Metadata = {
  title: 'Strony WordPress dla firm | Web-Boost',
  description: 'Projektuję strony WordPress dopasowane do Twojej firmy, z panelem do zarządzania treścią. Poznaj zakres wdrożenia i etapy współpracy.',
  alternates: { canonical: '/strony-www/strony-wordpress' },
};

const features = [
  { title: 'Samodzielna edycja', text: 'W uzgodnionym zakresie możesz aktualizować treści i zdjęcia w panelu WordPressa.', icon: IconEdit },
  { title: 'Projekt dla Twojej marki', text: 'Układ, kolory i typografię dopasowuję do Twojej firmy oraz potrzeb jej odbiorców.', icon: IconPalette },
  { title: 'Wygoda na różnych ekranach', text: 'Dostosowuję uzgodnione widoki do telefonów, tabletów i komputerów.', icon: IconDeviceMobile },
  { title: 'Możliwość rozwoju', text: 'Dobieramy funkcje i rozszerzenia do potrzeb strony oraz planów jej dalszej rozbudowy.', icon: IconSettings },
];
const deliverables = [
  ['Plan strony i treści', 'Ustalamy cele, liczbę podstron, strukturę treści oraz elementy przeznaczone do samodzielnej edycji.', IconSitemap],
  ['Projekt i wdrożenie', 'Projektuję wygląd dopasowany do marki, konfiguruję WordPress i wdrażam uzgodniony projekt.', IconLayoutGrid],
  ['Panel i funkcje', 'Przygotowuję uzgodnione możliwości edycji oraz potrzebne formularze i integracje.', IconEdit],
  ['Testy i publikacja', 'Sprawdzam uzgodnione widoki, odnośniki i funkcje, a następnie pomagam uruchomić stronę.', IconCircleCheck],
] as const;
const preparation = [
  ['Informacje o firmie', 'Opis działalności, oferta, dane kontaktowe i cel, jaki ma realizować strona.', IconBrowser],
  ['Treści i materiały marki', 'Logo, kolory, zdjęcia oraz teksty, do których masz prawa. Ustalimy, kto przygotuje brakujące materiały.', IconPhoto],
  ['Funkcje i edycja', 'Lista potrzebnych podstron, formularzy i integracji oraz informacje, które treści chcesz zmieniać samodzielnie.', IconFileText],
  ['Domena i hosting', 'W odpowiednim momencie dostęp do domeny, hostingu oraz obecnej strony, jeśli będzie potrzebna migracja.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i zakres', text: 'Poznaję Twoją firmę, cele strony i potrzeby dotyczące edycji.', icon: IconMessageCircle },
  { title: 'Struktura i projekt', text: 'Planuję podstrony, treści i wygląd dopasowany do marki.', icon: IconPalette },
  { title: 'Budowa w WordPressie', text: 'Wdrażam zaakceptowany projekt i konfiguruję uzgodnione funkcje.', icon: IconCode },
  { title: 'Testy i publikacja', text: 'Sprawdzam stronę i pomagam ją uruchomić po uzgodnionej akceptacji.', icon: IconRocket },
];
const timeline = [
  ['Ustalenie zakresu', 'Określamy cel, podstrony, funkcje, sposób edycji i podział pracy nad materiałami.'],
  ['Struktura i projekt', 'Planuję treści, przygotowuję wygląd strony i nanoszę uzgodnione uwagi.'],
  ['Wdrożenie i konfiguracja', 'Buduję stronę w WordPressie, uzupełniam uzgodnione treści i konfiguruję potrzebne rozszerzenia.'],
  ['Testy i publikacja', 'Sprawdzam uzgodnione widoki, formularze i odnośniki, a następnie pomagam uruchomić witrynę.'],
];
const questions = [
  ['Czym jest WordPress?', 'WordPress to system zarządzania treścią, który może służyć do tworzenia i prowadzenia stron internetowych. Zakres edycji i sposób konfiguracji ustalamy dla konkretnego projektu.'],
  ['Czy samodzielnie zmienię teksty i zdjęcia?', 'Tak, w uzgodnionym zakresie. Przed wyceną określimy, które elementy mają być dostępne w panelu i jak będzie wyglądać ich edycja.'],
  ['Czy WordPress wymaga aktualizacji i kopii zapasowych?', 'Tak. System, motywy i wtyczki wymagają regularnej obsługi, a kopie zapasowe pomagają w odtworzeniu strony. Zakres i odpowiedzialność za opiekę ustalamy osobno.'],
  ['Czy mogę później rozbudować stronę?', 'W wielu przypadkach tak. Możliwości zależą od projektu, użytych rozszerzeń i potrzebnych funkcji. Plan rozwoju warto omówić przed wdrożeniem.'],
  ['Ile kosztuje i jak długo powstaje strona WordPress?', 'Cena i termin zależą od liczby podstron, projektu, funkcji, integracji oraz dostępności materiałów. Wycenę i harmonogram przygotuję po poznaniu zakresu.'],
];

export default function WordPressService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page wordpress-service">
      <ServiceBreadcrumb name="Strony WordPress" path="/strony-www/strony-wordpress" description="Projektowanie i tworzenie stron internetowych WordPress z panelem do zarządzania uzgodnionymi treściami."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Strony WordPress</Label><h1>Strona, którą możesz rozwijać po <span>swojemu.</span></h1><p>Projektuję strony WordPress dopasowane do Twojej firmy, z panelem, który pozwala samodzielnie zarządzać uzgodnionymi treściami.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o stronie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Panel edycji</span><span>Projekt dopasowany do marki</span><span>Możliwość rozwoju</span></div></div>
        <div className="wordpress-visual" aria-hidden="true"><div className="wordpress-back"/><div className="wordpress-window"><div className="wordpress-bar"><span/><span/><span/><i/></div><div className="wordpress-body"><div className="wordpress-copy"><small>TWOJA STRONA I TREŚCI</small><strong>Twoja firma.<br/><em>Twoja przestrzeń.</em></strong><span/><span/><b>Poznaj ofertę <IconArrowUpRight size={14}/></b></div><div className="wordpress-panel"><div className="wordpress-panel-top"><IconEdit size={18}/><span>Panel treści</span></div><div className="wordpress-panel-body"><i/><span/><span/><b/></div></div></div><div className="wordpress-footer"><span>Projekt</span><span>Edycja</span><span>Rozwój</span></div></div><div className="wordpress-badge"><IconBrandWordpress size={38} stroke={1.25}/></div><span className="wordpress-node wordpress-node-one"/><span className="wordpress-node wordpress-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Strona WordPress</Label><h2>Witryna gotowa na codzienną <span>pracę.</span></h2></div><p>WordPress może być dobrym rozwiązaniem, jeśli chcesz przedstawiać ofertę i samodzielnie aktualizować wybrane treści.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do gotowej <span>strony.</span></h2></div><p>Przed rozpoczęciem ustalamy liczbę podstron, potrzebne funkcje, zakres edycji i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Przygotowanie treści, płatne licencje, dodatkowe integracje, rozbudowane SEO oraz stała opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>WordPress i możliwości</Label><h2>Rozwiązanie dopasowane do <span>potrzeb.</span></h2></div><p>Sposób budowy i dobór narzędzi zależą od potrzebnej edycji, funkcji, preferencji klienta i budżetu.</p></div><div className="firm-tech-grid"><article><IconBrandWordpress className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Zarządzanie treścią</span><h3>Panel WordPress</h3><p>WordPress umożliwia zarządzanie treścią z poziomu panelu. Uzgodnimy, które elementy mają być edytowalne oraz kto będzie je aktualizować.</p></article><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Funkcje i rozszerzenia</span><h3>Narzędzia dobrane do projektu</h3><p>Formularze, dodatkowe funkcje i integracje dobieramy do uzgodnionego zakresu. Część rozszerzeń może wymagać płatnej licencji lub odnowienia.</p></article></div><div className="firm-info-strip"><strong>Co z aktualizacjami i kopiami zapasowymi?</strong><p>WordPress, motyw i wtyczki wymagają regularnej obsługi. Przed uruchomieniem ustalimy sposób wykonywania kopii zapasowych oraz odpowiedzialność za aktualizacje; stała opieka jest osobną usługą.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć wszystkiego na pierwszą rozmowę. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba podstron, zakres projektu i edycji, gotowość treści, integracje, wersje językowe, migracja oraz ewentualne licencje. Ustalimy też odpowiedzialność za materiały i dostęp do hostingu.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>WordPress czy rozwiązanie <span>dedykowane?</span></h2></div><div><p>WordPress może sprawdzić się, gdy zależy Ci na zarządzaniu treścią w panelu. Przy nietypowych funkcjach lub integracjach warto też rozważyć inne rozwiązanie. Dobór technologii uzgodnimy po poznaniu projektu.</p><div className="firm-actions"><a className="firm-outline" href="/strony-www/dedykowane-serwisy-www">Poznaj dedykowane serwisy <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="firm-outline" href="/strony-www/redesign-stron-internetowych">Poznaj redesign stron <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-work wordpress-project-section"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Wybrana realizacja</Label><h2>Strona dla <span>InSteel&amp;Glass.</span></h2></div><p>Poznaj projekt strony prezentującej producenta konstrukcji stalowych i szklanych.</p></div><div className="wordpress-project-grid"><a className="wordpress-project-image" href="https://web-boost.pl/portfolio/insteelglass/" aria-label="Zobacz realizację InSteel&Glass"><Image src="/portfolio/insteel.jpg" alt="Szklana balustrada w realizacji InSteel&Glass" width={1024} height={768} sizes="(max-width: 800px) 90vw, 650px"/></a><div className="wordpress-project-copy"><span>Strona firmowa · WordPress</span><h3>InSteel&amp;Glass</h3><p>Witryna prezentuje ofertę oraz realizacje firmy zajmującej się konstrukcjami stalowymi i szklanymi.</p><a className="firm-outline" href="https://web-boost.pl/portfolio/insteelglass/">Zobacz projekt <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje strona <span>WordPress?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu zakresu, funkcji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na treści, dostęp do hostingu lub akceptacje, zmiany zakresu i dodatkowe integracje mogą wpłynąć na termin.</p></div></div></div></section>
      <ServiceExtras/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje strona <span>WordPress?</span></h2><p>Koszt zależy od liczby podstron, projektu, funkcji i potrzebnych integracji. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Strona WordPress</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres strony, sposób edycji i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Strony%20WordPress#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Portfolio</Label><h2>Poznaj powiązany <span>projekt.</span></h2></div><div><p>Zobacz przykład pracy związanej z tą usługą.</p><a className="firm-outline" href="/portfolio#insteelglass">Zobacz InSteel&Glass w portfolio <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
