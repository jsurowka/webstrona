import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconFilter, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../systemy-rezerwacji/booking.css';
import './dashboard.css';

export const metadata: Metadata = {
  title: 'Dashboardy i raporty dla firm | Web-Boost',
  description: 'Projektuję dashboardy i raporty dopasowane do danych oraz celów firmy. Poznaj możliwości, etapy realizacji i sposób wyceny.',
  alternates: { canonical: '/aplikacje/dashboardy-i-raporty' },
};

const features = [
  { title: 'Dane w jednym widoku', text: 'Ustalamy źródła i wskaźniki, które warto przedstawić osobom korzystającym z raportu.', icon: IconDatabase },
  { title: 'Czytelne wizualizacje', text: 'Dobieram wykresy i zestawienia do rodzaju danych oraz pytań, na które mają odpowiadać.', icon: IconChartBar },
  { title: 'Filtry i zakresy', text: 'W uzgodnionym zakresie planujemy filtry, okresy i możliwość przeglądania szczegółów.', icon: IconFilter },
  { title: 'Dostęp i integracje', text: 'Ustalamy role użytkowników, zakres dostępu oraz połączenia z wybranymi źródłami danych.', icon: IconLink },
];
const deliverables = [
  ['Analiza potrzeb', 'Poznaję cele raportowania, odbiorców, dostępne dane i decyzje, które raport ma wspierać.', IconLayoutGrid],
  ['Projekt dashboardu', 'Planuję uzgodnione wskaźniki, widoki, filtry i sposób prezentacji danych.', IconPalette],
  ['Budowa i integracje', 'Wdrażam uzgodnione widoki oraz połączenia z wybranymi źródłami danych.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione obliczenia, widoki i poziomy dostępu oraz pomagam uruchomić rozwiązanie.', IconCircleCheck],
] as const;
const preparation = [
  ['Cele i odbiorcy', 'Informacje o osobach korzystających z raportu oraz pytaniach i decyzjach, które mają wspierać dane.', IconUsers],
  ['Wskaźniki i definicje', 'Lista potrzebnych wskaźników, okresów, filtrów oraz sposobów obliczania najważniejszych wartości.', IconChartBar],
  ['Źródła i jakość danych', 'Informacje o systemach, plikach, strukturze danych i częstotliwości ich aktualizacji.', IconDatabase],
  ['Dostępy i integracje', 'W odpowiednim momencie dostęp do źródeł i dokumentacji systemów przeznaczonych do integracji.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję Twoją firmę, odbiorców raportów i dostępne źródła danych.', icon: IconMessageCircle },
  { title: 'Plan i projekt', text: 'Ustalamy wskaźniki, definicje, widoki i potrzebne filtry.', icon: IconPalette },
  { title: 'Budowa i integracje', text: 'Wdrażam uzgodnione widoki i połączenia ze źródłami danych.', icon: IconCode },
  { title: 'Testy i uruchomienie', text: 'Sprawdzam uzgodnione obliczenia i pomagam uruchomić rozwiązanie.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy cele, źródła, definicje wskaźników, role, widoki i odpowiedzialność za dane.'],
  ['Struktura i projekt', 'Planuję zestawienia i filtry; omawiamy projekt oraz uzgodnione poprawki.'],
  ['Budowa i integracje', 'Wdrażam zaakceptowany dashboard i połączenia przewidziane w zakresie.'],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione obliczenia, filtry i poziomy dostępu przed uruchomieniem.'],
];
const questions = [
  ['Czym jest dashboard?', 'To widok, który prezentuje wybrane dane i wskaźniki w formie dopasowanej do potrzeb odbiorców. Zakres zestawień ustalamy indywidualnie.'],
  ['Czy dashboard może pobierać dane z kilku źródeł?', 'Tak, jeśli uzgodnimy odpowiednie integracje. Możliwość i koszt zależą od dostępności danych, API, ich jakości oraz warunków dostawców.'],
  ['Jak często aktualizowane są dane?', 'Częstotliwość ustalamy dla projektu. Może zależeć od źródła danych, ograniczeń usług zewnętrznych, kosztów i potrzeb użytkowników.'],
  ['Czy raport może mieć filtry i różne poziomy dostępu?', 'Tak, takie funkcje mogą być częścią zakresu. Przed wyceną określimy filtry, role oraz informacje dostępne poszczególnym użytkownikom.'],
  ['Ile kosztuje i jak długo powstaje dashboard?', 'Cena i termin zależą od liczby wskaźników i widoków, dostępności danych, integracji oraz zakresu uprawnień. Wycenę i harmonogram przygotuję po poznaniu projektu.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych widoków i funkcji raportu.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze dashboardu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju raportowania', text: 'Przygotuję propozycje kolejnych działań dopasowanych do potrzeb Twojej firmy.', icon: IconRoute },
];

export default function DashboardService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page dashboard-service">
      <ServiceBreadcrumb name="Dashboardy i raporty" path="/aplikacje/dashboardy-i-raporty" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie dashboardów i raportów dopasowanych do danych oraz potrzeb firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Dashboardy i raporty</Label><h1>Twoje dane w czytelnej <span>perspektywie.</span></h1><p>Projektuję dashboardy i raporty, które porządkują uzgodnione dane i pomagają zespołowi znaleźć potrzebne informacje.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Źródła danych</span><span>Czytelne widoki</span><span>Możliwość integracji</span></div></div>
        <div className="booking-visual dashboard-visual" aria-hidden="true"><div className="booking-back"/><div className="booking-window"><div className="booking-bar"><span/><span/><span/><i/></div><div className="booking-body"><div className="booking-copy"><small>DASHBOARD I RAPORTY</small><strong>Ważne dane.<br/><em>Jasny obraz.</em></strong><span/><span/><b>Poznaj raport <IconArrowUpRight size={14}/></b></div><div className="dashboard-card"><div className="dashboard-card-top"><IconChartBar size={18}/><span>Przegląd danych</span></div><div className="dashboard-card-body"><div className="dashboard-card-lines"><i/><i/></div><div className="dashboard-card-bars"><i/><i/><i/><i/><i/></div></div></div></div><div className="booking-footer"><span>Dane</span><span>Wykresy</span><span>Raporty</span></div></div><div className="booking-badge"><IconChartBar size={38} stroke={1.25}/></div><span className="booking-node booking-node-one"/><span className="booking-node booking-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Dashboardy i raporty</Label><h2>Informacje dopasowane do Twoich <span>decyzji.</span></h2></div><p>Widoki planujemy wokół danych, pytań i potrzeb osób korzystających z raportu.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od danych do czytelnego <span>raportu.</span></h2></div><p>Przed rozpoczęciem ustalamy źródła, wskaźniki, widoki, integracje i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty narzędzi zewnętrznych, przygotowanie danych, dodatkowe integracje oraz dalsza opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Rozwiązanie dopasowane do Twoich <span>danych.</span></h2></div><p>Technologię dobieramy do źródeł danych, preferencji klienta, potrzebnych widoków, budżetu i złożoności projektu.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy wystarczą gotowe możliwości</span><h3>Gotowe narzędzia</h3><p>Istniejąca platforma raportowa może sprawdzić się przy standardowych potrzebach. Uzgodnimy możliwości konfiguracji, ograniczenia i koszty usług.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Rozwiązanie dedykowane</h3><p>Przy bardziej złożonych potrzebach możemy zaplanować dashboard, np. z interfejsem Next.js oraz odpowiednio dobranym zapleczem i bazą danych.</p></article></div><div className="firm-info-strip"><strong>Co z aktualizacją i jakością danych?</strong><p>Ustalimy źródła, definicje wskaźników i częstotliwość odświeżania. Możliwości oraz koszty zależą od dostępnych danych, narzędzi i uzgodnionego zakresu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba źródeł i wskaźników, jakość danych, częstotliwość aktualizacji, filtry, role i integracje. Ustalimy również koszty usług zewnętrznych oraz odpowiedzialność za przygotowanie danych.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy dashboard <span>dedykowany?</span></h2></div><div><p>Gotowa platforma może wystarczyć przy standardowych potrzebach. Rozwiązanie dedykowane warto rozważyć, gdy widoki lub integracje wymagają większego dopasowania. Dobór ustalimy po poznaniu projektu.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>dashboard?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu danych, widoków, integracji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na dane, dostępy lub akceptacje, niejednoznaczne definicje wskaźników, dodatkowe integracje i przygotowanie danych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="dashboard-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="dashboard-extras-title">Więcej niż gotowy <span>raport.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z raportu i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>dashboard?</span></h2><p>Koszt zależy od danych, wskaźników, widoków i integracji. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Dashboardy i raporty</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, źródła danych i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Dashboardy%20i%20raporty#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
