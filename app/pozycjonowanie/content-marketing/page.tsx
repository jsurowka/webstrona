import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconFilter, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../../aplikacje/systemy-rezerwacji/booking.css';
import '../../aplikacje/dashboardy-i-raporty/dashboard.css';
import '../../aplikacje/aplikacje-webowe/web-app.css';
import '../../aplikacje/automatyzacja-procesow/automation.css';
import './content-marketing.css';

export const metadata: Metadata = {
  title: 'Content marketing dla firm | Web-Boost',
  description: 'Content marketing dla firm: strategia treści, artykuły i treści na stronę, aktualizacja oraz analiza efektów. Poznaj zakres współpracy.',
  alternates: { canonical: '/pozycjonowanie/content-marketing' },
};

const features = [
  { title: 'Poznanie odbiorców', text: 'Analizuję potrzeby klientów, ich pytania oraz cele, które mają wspierać treści.', icon: IconUsers },
  { title: 'Strategia i tematy', text: 'Proponuję kierunki komunikacji, tematy i formaty dopasowane do oferty oraz etapu decyzji zakupowej.', icon: IconRoute },
  { title: 'Tworzenie treści', text: 'Przygotowuję uzgodnione artykuły, poradniki i treści na stronę w stylu Twojej marki.', icon: IconFileText },
  { title: 'Analiza i aktualizacja', text: 'Omawiamy wyniki i możliwości rozwoju lub aktualizacji opublikowanych materiałów.', icon: IconChartBar },
];
const deliverables = [
  ['Analiza i cele', 'Poznaję Twoją ofertę, odbiorców, istniejące materiały i cele biznesowe.', IconUsers],
  ['Plan treści', 'Przygotowuję uzgodnioną listę tematów i propozycję priorytetów lub harmonogramu.', IconRoute],
  ['Tworzenie i redakcja', 'Opracowuję materiały w oparciu o research, wiedzę firmy i wspólnie ustalony styl.', IconFileText],
  ['Publikacja i rozwój', 'Po akceptacji publikuję materiały lub przekazuję je zespołowi; dalszy rozwój ustalamy osobno.', IconCircleCheck],
] as const;
const preparation = [
  ['Oferta i klienci', 'Opisz usługi, odbiorców, cele i pytania, które najczęściej zadają klienci.', IconUsers],
  ['Wiedza i materiały', 'Przygotuj informacje o ofercie, dotychczasowe treści, źródła i przykłady realizacji.', IconFileText],
  ['Styl marki', 'Podziel się zasadami komunikacji, preferowanym językiem i przykładami materiałów, które Ci odpowiadają.', IconPalette],
  ['Dostępy i akceptacje', 'Ustal osobę do kontaktu i weryfikacji faktów; jeśli publikuję treści, przygotuj odpowiedni dostęp do CMS.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję Twoją firmę, odbiorców i cele komunikacji.', icon: IconMessageCircle },
  { title: 'Plan i priorytety', text: 'Ustalamy tematy, formaty, harmonogram i zakres współpracy.', icon: IconRoute },
  { title: 'Tworzenie i akceptacja', text: 'Przygotowuję treści, a Ty weryfikujesz informacje i przekazujesz uwagi.', icon: IconFileText },
  { title: 'Publikacja i rozwój', text: 'Przekazuję lub publikuję materiały i omawiamy kolejne działania.', icon: IconCircleCheck },
];
const timeline = [
  ['Rozmowa i materiały', 'Ustalamy cele, zakres i odbiorców oraz zbieramy informacje od Twojej firmy.'],
  ['Strategia i research', 'Analizuję pytania klientów i istniejące treści, a następnie proponuję tematy i priorytety.'],
  ['Tworzenie i poprawki', 'Przygotowuję uzgodnione materiały; weryfikujesz fakty i przekazujesz uwagi w ustalonym terminie.'],
  ['Publikacja i ocena', 'Po akceptacji publikuję treści lub przekazuję je Tobie. W uzgodnionym zakresie omawiamy dostępne wyniki.'],
];
const questions = [
  ['Czym jest content marketing?', 'To planowanie, tworzenie i rozwijanie treści, które odpowiadają na potrzeby odbiorców i wspierają cele firmy, na przykład edukację klientów, rozpoznawalność lub pozyskiwanie zapytań.'],
  ['Jakie treści mogą powstać?', 'W zależności od ustalonego zakresu mogą to być artykuły blogowe, poradniki, treści ofertowe lub aktualizacje istniejących podstron. Format dobieramy do celu i odbiorców.'],
  ['Czy muszę dostarczyć gotowe teksty?', 'Nie. Przydadzą się informacje o Twojej ofercie, klientach i branży oraz kontakt do osoby, która zweryfikuje fakty. Możesz również przekazać materiały do opracowania.'],
  ['Czy usługa obejmuje publikację i SEO?', 'Może obejmować przygotowanie i publikację w CMS oraz uzgodnione elementy optymalizacji treści. Szczegóły, dostępy i odpowiedzialność ustalamy przed rozpoczęciem.'],
  ['Kiedy pojawią się efekty?', 'Czas zależy od celu, jakości i dystrybucji treści, konkurencji oraz stanu witryny. Nie gwarantuję konkretnej pozycji, ruchu ani liczby zapytań.'],
  ['Czy mogę zamówić jednorazowe materiały?', 'Tak, zakres może obejmować pojedyncze materiały, plan treści albo stałą współpracę. Liczbę publikacji i terminy ustalamy indywidualnie.'],
  ['Ile kosztuje współpraca?', 'Cena zależy od liczby i rodzaju materiałów, researchu, specjalizacji, liczby poprawek i publikacji. Po poznaniu potrzeb przygotuję indywidualną wycenę.'],
];
const extras = [
  { title: 'Wskazówki redakcyjne', text: 'Otrzymasz praktyczne wskazówki dotyczące uzgodnionych treści i ich dalszej aktualizacji.', icon: IconBook2 },
  { title: 'Konsultacja materiałów', text: 'Omówimy przygotowane treści, Twoje uwagi i pytania dotyczące publikacji.', icon: IconMessageCircle },
  { title: 'Plan kolejnych działań', text: 'Otrzymasz propozycje kolejnych tematów lub usprawnień dopasowanych do potrzeb firmy.', icon: IconRoute },
];

export default function ContentMarketingService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page content-marketing-service">
      <ServiceBreadcrumb name="Content marketing" path="/pozycjonowanie/content-marketing" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Strategia content marketingu, tworzenie i rozwój treści dopasowanych do odbiorców i celów firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Content marketing</Label><h1>Treści, które pracują <span>dla Twojej firmy.</span></h1><p>Pomagam planować i tworzyć wartościowe treści, które odpowiadają na pytania klientów, przedstawiają Twoją ofertę i wspierają widoczność firmy.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Strategia treści</span><span>Tworzenie i rozwój</span><span>Analiza efektów</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>CONTENT MARKETING</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>STRATEGIA</small><strong>Potrzeby odbiorców</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>TREŚCI</small><strong>Wiedza i oferta</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>ROZWÓJ</small><strong>Publikacja i wnioski</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Content marketing</Label><h2>Dobre treści zaczynają się od <span>potrzeb klientów.</span></h2></div><p>Dobieramy tematy i formaty do Twojej oferty, odbiorców, celów oraz możliwości regularnej publikacji.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do rozwoju <span>treści.</span></h2></div><p>Przed rozpoczęciem ustalamy zakres strategii, liczbę i rodzaj materiałów, zasady akceptacji oraz publikacji.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres tworzenia, publikacji, aktualizacji i dalszej współpracy ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Treści i publikacja</Label><h2>Od pomysłu do wartościowej <span>publikacji.</span></h2></div><p>Formę i kanały publikacji dopasowuję do odbiorców, celu materiału i możliwości Twojej firmy.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Formaty i kanały</span><h3>Treści dopasowane do celu</h3><p>W zależności od potrzeb przygotowuję artykuły, poradniki, treści ofertowe lub aktualizacje istniejących stron. Kanały dystrybucji i publikację ustalamy osobno.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Jakość i wiarygodność</span><h3>Wiedza Twojej firmy</h3><p>Łączę informacje od Ciebie ze sprawdzonymi źródłami, dbając o czytelną strukturę, dopasowanie do pytań odbiorców i uzgodniony styl komunikacji.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>W zależności od celu i dostępnych danych obserwujemy m.in. wyświetlenia, ruch, zaangażowanie lub zapytania. Wskaźniki ustalamy przed rozpoczęciem; wyniki zależą także od konkurencji i dystrybucji.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba i długość materiałów, stopień specjalizacji, zakres researchu i publikacji, liczba poprawek oraz dostępność ekspertów i materiałów.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Content marketing i SEO — jak się <span>uzupełniają?</span></h2></div><div><p>Content marketing pomaga odpowiadać na pytania klientów i budować relację z marką. SEO wspiera odnajdywanie treści w wyszukiwarce. Możemy połączyć oba podejścia lub skupić się na wybranym zakresie.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstają Twoje <span>treści?</span></h2></div><p>Harmonogram ustalamy po poznaniu liczby materiałów, zakresu researchu, dostępności informacji i czasu potrzebnego na akceptację.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na informacje od ekspertów, materiały, akceptacje lub dostępy, a także dodatkowe poprawki i zmiana zakresu mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="content-marketing-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="content-marketing-extras-title">Więcej niż gotowy <span>tekst.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>content marketing?</span></h2><p>Koszt zależy od strategii, liczby i rodzaju materiałów, researchu, publikacji oraz zakresu dalszych działań. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Content marketing</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Content%20marketing#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
