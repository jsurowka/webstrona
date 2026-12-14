import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBrandNextjs, IconBrandWordpress, IconBrowser, IconCircleCheck, IconCode, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPhoto, IconPlus, IconRocket, IconSearch, IconShieldCheck, IconSitemap } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './nextjs.css';

export const metadata: Metadata = {
  title: 'Strony Next.js dla firm | Web-Boost',
  description: 'Projektuję strony Next.js dopasowane do celów firmy, z możliwością integracji i połączenia z CMS-em. Poznaj zakres oraz etapy współpracy.',
  alternates: { canonical: '/strony-www/strony-nextjs' },
};

const features = [
  { title: 'Projekt dopasowany do marki', text: 'Projektuję strukturę i wygląd strony wokół potrzeb firmy oraz jej odbiorców.', icon: IconPalette },
  { title: 'Przemyślane działanie', text: 'Dobieram sposób budowy strony, zasoby i funkcje do jej zawartości oraz celów.', icon: IconCode },
  { title: 'Wygoda na różnych ekranach', text: 'Uzgodnione widoki dostosowuję do telefonów, tabletów i komputerów.', icon: IconDeviceMobile },
  { title: 'Integracje i rozwój', text: 'Możemy zaplanować połączenia z systemami oraz kolejne funkcje, jeśli wymagają tego potrzeby projektu.', icon: IconLink },
];
const deliverables = [
  ['Plan strony i treści', 'Ustalamy cele, strukturę podstron, odbiorców oraz potrzebne funkcje i integracje.', IconSitemap],
  ['Projekt i wdrożenie', 'Projektuję wygląd dopasowany do marki i buduję zaakceptowane widoki w Next.js.', IconLayoutGrid],
  ['Edycja i integracje', 'Jeśli potrzebujesz panelu, dobieramy CMS oraz ustalamy zakres edycji i połączeń z innymi systemami.', IconLink],
  ['Testy i publikacja', 'Sprawdzam uzgodnione widoki, odnośniki i funkcje, a następnie pomagam uruchomić stronę.', IconCircleCheck],
] as const;
const preparation = [
  ['Informacje o firmie', 'Opis działalności, oferta, dane kontaktowe i cel, jaki ma realizować strona.', IconBrowser],
  ['Treści i materiały marki', 'Logo, kolory, zdjęcia oraz teksty, do których masz prawa. Ustalimy, kto przygotuje brakujące materiały.', IconPhoto],
  ['Funkcje i edycja', 'Lista podstron, formularzy i integracji oraz informacje, które treści chcesz zmieniać samodzielnie.', IconFileText],
  ['Domena, hosting i dostęp', 'W odpowiednim momencie dostęp do domeny, hostingu oraz obecnej strony lub systemów, jeśli będą potrzebne.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i zakres', text: 'Poznaję Twoją firmę, cele strony oraz potrzeby związane z edycją.', icon: IconMessageCircle },
  { title: 'Struktura i projekt', text: 'Planuję treści, podstrony i wygląd dopasowany do marki.', icon: IconPalette },
  { title: 'Budowa i integracje', text: 'Wdrażam zaakceptowany projekt oraz uzgodnione funkcje i połączenia.', icon: IconCode },
  { title: 'Testy i publikacja', text: 'Sprawdzam stronę i pomagam ją uruchomić po uzgodnionej akceptacji.', icon: IconRocket },
];
const timeline = [
  ['Ustalenie zakresu', 'Określamy cele, podstrony, funkcje, edycję treści i podział pracy nad materiałami.'],
  ['Struktura i projekt', 'Planuję układ i treści, przygotowuję wygląd strony i nanoszę uzgodnione uwagi.'],
  ['Wdrożenie i integracje', 'Buduję stronę w Next.js, uzupełniam uzgodnione treści i konfiguruję potrzebne połączenia.'],
  ['Testy i publikacja', 'Sprawdzam uzgodnione widoki, formularze i odnośniki, a następnie pomagam uruchomić witrynę.'],
];
const questions = [
  ['Czym jest Next.js?', 'Next.js to framework do budowania stron i aplikacji opartych na React. Sposób działania dobieramy do treści, potrzebnych funkcji i środowiska wdrożenia.'],
  ['Czy samodzielnie zmienię teksty i zdjęcia?', 'Tak, jeśli uzgodnimy połączenie z odpowiednim CMS-em lub innym panelem. Przed wyceną określimy, które treści mają być edytowalne.'],
  ['Czy Next.js zapewnia wysokie pozycje w Google?', 'Sama technologia nie gwarantuje pozycji ani wyników wydajności. Na efekty wpływają m.in. projekt, treści, konfiguracja, hosting i dalszy rozwój strony.'],
  ['Czy strona Next.js potrzebuje specjalnego hostingu?', 'Wymagania zależą od sposobu zbudowania strony i jej funkcji. Przed wdrożeniem dobierzemy odpowiednie środowisko oraz ustalimy związane z nim koszty.'],
  ['Ile kosztuje i jak długo powstaje strona Next.js?', 'Cena i termin zależą od liczby podstron, projektu, CMS-a, funkcji, integracji oraz dostępności materiałów. Wycenę i harmonogram przygotuję po poznaniu zakresu.'],
];

export default function NextjsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page nextjs-service">
      <ServiceBreadcrumb name="Strony Next.js" path="/strony-www/strony-nextjs" description="Projektowanie i tworzenie stron internetowych Next.js z funkcjami i integracjami dopasowanymi do potrzeb firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Strony Next.js</Label><h1>Strona zbudowana z myślą o <span>rozwoju.</span></h1><p>Projektuję i tworzę strony Next.js dopasowane do Twojej marki, potrzebnych funkcji i sposobu pracy z treścią.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o stronie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Indywidualny projekt</span><span>Możliwość integracji</span><span>Różne rozmiary ekranów</span></div></div>
        <div className="nextjs-visual" aria-hidden="true"><div className="nextjs-back"/><div className="nextjs-window"><div className="nextjs-bar"><span/><span/><span/><i/></div><div className="nextjs-body"><div className="nextjs-copy"><small>TWOJA STRONA NEXT.JS</small><strong>Dobry projekt.<br/><em>Solidne podstawy.</em></strong><span/><span/><b>Poznaj ofertę <IconArrowUpRight size={14}/></b></div><div className="nextjs-panel"><div className="nextjs-panel-top"><IconCode size={18}/><span>Twój projekt</span></div><div className="nextjs-panel-body"><i/><span/><span/><b/></div></div></div><div className="nextjs-footer"><span>Projekt</span><span>Funkcje</span><span>Rozwój</span></div></div><div className="nextjs-badge"><IconBrandNextjs size={38} stroke={1.25}/></div><span className="nextjs-node nextjs-node-one"/><span className="nextjs-node nextjs-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Strona Next.js</Label><h2>Technologia dopasowana do <span>celu.</span></h2></div><p>Next.js może sprawdzić się w projektach wymagających indywidualnego interfejsu, integracji lub dalszej rozbudowy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do gotowej <span>strony.</span></h2></div><p>Przed rozpoczęciem ustalamy liczbę podstron, funkcje, sposób edycji treści i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Przygotowanie treści, płatne narzędzia, dodatkowe integracje, rozbudowane SEO oraz stała opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i CMS</Label><h2>Rozwiązanie dopasowane do <span>potrzeb.</span></h2></div><p>Sposób budowy, edycji treści i uruchomienia strony dobieramy do funkcji, preferencji klienta i budżetu.</p></div><div className="firm-tech-grid"><article><IconBrandNextjs className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Indywidualny interfejs</span><h3>Strona w Next.js</h3><p>Next.js pozwala budować interfejs i dobrać sposób generowania treści do projektu. Zakres funkcji, integracji i potrzebne zaplecze ustalamy przed wyceną.</p></article><article><IconLayoutGrid className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy chcesz edytować treści</span><h3>Połączenie z CMS-em</h3><p>Jeśli chcesz samodzielnie aktualizować treści, możemy połączyć stronę z odpowiednim CMS-em. Uzgodnimy edytowalne elementy, uprawnienia i koszty narzędzia.</p></article></div><div className="firm-info-strip"><strong>Czy każda strona potrzebuje CMS-a?</strong><p>Nie zawsze. Wspólnie ustalimy, jak często zmieniasz treści i kto będzie nimi zarządzać. Hosting oraz późniejsze aktualizacje i opiekę również dobieramy do sposobu wdrożenia.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć wszystkiego na pierwszą rozmowę. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba podstron, zakres projektu, CMS, funkcje, integracje, wersje językowe, migracja i gotowość materiałów. Ustalimy również potrzebne środowisko i koszty narzędzi.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Next.js czy <span>WordPress?</span></h2></div><div><p>Next.js może sprawdzić się przy indywidualnym interfejsie i bardziej złożonych integracjach. WordPress oferuje panel do zarządzania treścią; stronę Next.js również można połączyć z CMS-em. Wybór uzgodnimy po poznaniu projektu.</p><div className="firm-actions"><a className="firm-outline" href="/strony-www/strony-wordpress">Poznaj strony WordPress <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="firm-outline" href="/strony-www/dedykowane-serwisy-www">Poznaj dedykowane serwisy <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje strona <span>Next.js?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu zakresu, funkcji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na treści, dostępy lub akceptacje, zmiany zakresu i dodatkowe integracje mogą wpłynąć na termin.</p></div></div></div></section>
      <ServiceExtras/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje strona <span>Next.js?</span></h2><p>Koszt zależy od liczby podstron, projektu, funkcji, CMS-a i potrzebnych integracji. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Strona Next.js</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres strony, sposób edycji i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Strony%20Next.js#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
