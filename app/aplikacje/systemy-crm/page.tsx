import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../systemy-rezerwacji/booking.css';
import './crm.css';

export const metadata: Metadata = {
  title: 'Systemy CRM dla firm | Web-Boost',
  description: 'Projektuję systemy CRM dopasowane do obsługi klientów i procesu sprzedaży. Poznaj możliwości, etapy współpracy i wycenę.',
  alternates: { canonical: '/aplikacje/systemy-crm' },
};

const features = [
  { title: 'Informacje o klientach', text: 'W uzgodnionym zakresie porządkujemy dane kontaktowe, historię współpracy i informacje potrzebne zespołowi.', icon: IconUsers },
  { title: 'Etapy sprzedaży', text: 'Planujemy sposób śledzenia zapytań i szans sprzedaży dopasowany do procesu Twojej firmy.', icon: IconChartBar },
  { title: 'Zadania i współpraca', text: 'System może pomagać w przydzielaniu zadań oraz przekazywaniu informacji między pracownikami.', icon: IconCircleCheck },
  { title: 'Role i integracje', text: 'Ustalamy role użytkowników, zakres dostępu oraz potrzebne połączenia z innymi narzędziami.', icon: IconLink },
];
const deliverables = [
  ['Analiza procesu', 'Poznaję sposób pozyskiwania i obsługi klientów, etapy sprzedaży, potrzeby zespołu oraz dane używane w pracy.', IconLayoutGrid],
  ['Projekt interfejsu', 'Planuję uzgodnione widoki, ścieżki użytkowników, role oraz sposób prezentacji danych.', IconPalette],
  ['Budowa i integracje', 'Wdrażam uzgodnione funkcje i, jeśli ustalimy, połączenia z wybranymi narzędziami.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze obsługi klienta oraz pomagam uruchomić system po akceptacji.', IconCircleCheck],
] as const;
const preparation = [
  ['Proces i cele', 'Opis obecnego sposobu pracy, etapów sprzedaży, trudności oraz celów, które ma wspierać CRM.', IconChartBar],
  ['Zespół i uprawnienia', 'Informacje o osobach korzystających z systemu, ich zadaniach i potrzebnym zakresie dostępu.', IconUsers],
  ['Dane i materiały', 'Przykładowe pola danych, używane formularze oraz informacje o źródłach danych i ewentualnym imporcie.', IconFileText],
  ['Dostępy i integracje', 'W odpowiednim momencie dostęp do obecnych narzędzi i dokumentacji systemów przeznaczonych do integracji.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję Twoją firmę, proces sprzedaży i sposób pracy zespołu.', icon: IconMessageCircle },
  { title: 'Plan i projekt', text: 'Ustalamy dane, role, widoki i funkcje potrzebne na start.', icon: IconPalette },
  { title: 'Budowa i integracje', text: 'Wdrażam uzgodnione funkcje i połączenia z innymi narzędziami.', icon: IconCode },
  { title: 'Testy i uruchomienie', text: 'Sprawdzam uzgodnione scenariusze i pomagam uruchomić system.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy proces, dane, role, funkcje, integracje i odpowiedzialność za materiały.'],
  ['Struktura i projekt', 'Planuję widoki oraz przepływy pracy; omawiamy projekt i uzgodnione poprawki.'],
  ['Budowa i integracje', 'Wdrażam zaakceptowany system i połączenia przewidziane w zakresie.'],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze, role i działanie systemu przed uruchomieniem.'],
];
const questions = [
  ['Czym jest system CRM?', 'CRM pomaga porządkować informacje o klientach i wspierać proces ich obsługi. Konkretne widoki i funkcje dobieramy do sposobu pracy Twojej firmy.'],
  ['Czy system może mieć różne role i uprawnienia?', 'Tak, jeśli uzgodnimy taki zakres. Przed wyceną określimy role oraz to, jakie dane i działania mają być dostępne poszczególnym osobom.'],
  ['Czy można przenieść dane z obecnego narzędzia?', 'Może to być możliwe po sprawdzeniu formatu, jakości i dostępności danych. Zakres importu, przygotowanie danych i sposób weryfikacji ustalimy przed wyceną.'],
  ['Czy CRM może łączyć się z innymi systemami?', 'Tak, w uzgodnionym zakresie. Możliwość, kierunek wymiany danych i koszt zależą od narzędzi, dostępności API oraz warunków dostawców.'],
  ['Ile kosztuje i jak długo powstaje CRM?', 'Cena i termin zależą od procesu, liczby funkcji i ról, integracji oraz migracji danych. Wycenę i harmonogram przygotuję po poznaniu zakresu.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji systemu i pracy z danymi.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze systemu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju systemu', text: 'Przygotuję propozycje kolejnych działań dopasowanych do sposobu pracy Twojej firmy.', icon: IconRoute },
];

export default function CrmService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page crm-service">
      <ServiceBreadcrumb name="Systemy CRM" path="/aplikacje/systemy-crm" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie systemów CRM dopasowanych do obsługi klientów oraz procesu sprzedaży firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Systemy CRM</Label><h1>Relacje z klientami pod dobrą <span>opieką.</span></h1><p>Projektuję systemy CRM dopasowane do Twojej firmy, które pomagają uporządkować informacje o klientach i pracę nad sprzedażą.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o systemie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Informacje o klientach</span><span>Proces sprzedaży</span><span>Możliwość integracji</span></div></div>
        <div className="booking-visual crm-visual" aria-hidden="true"><div className="booking-back"/><div className="booking-window"><div className="booking-bar"><span/><span/><span/><i/></div><div className="booking-body"><div className="booking-copy"><small>SYSTEM CRM</small><strong>Klienci.<br/><em>Relacje. Działania.</em></strong><span/><span/><b>Poznaj system <IconArrowUpRight size={14}/></b></div><div className="crm-board"><div className="crm-board-top"><IconChartBar size={18}/><span>Etapy współpracy</span></div><div className="crm-board-columns"><div><i/><b/><b/></div><div><i/><b/><b/></div><div><i/><b/></div></div></div></div><div className="booking-footer"><span>Klienci</span><span>Sprzedaż</span><span>Zadania</span></div></div><div className="booking-badge"><IconDatabase size={38} stroke={1.25}/></div><span className="booking-node booking-node-one"/><span className="booking-node booking-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>System CRM</Label><h2>Informacje, które wspierają codzienną <span>pracę.</span></h2></div><p>CRM planujemy wokół obsługi klientów, procesu sprzedaży i potrzeb Twojego zespołu.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od procesu do działającego <span>systemu.</span></h2></div><p>Przed rozpoczęciem ustalamy potrzeby zespołu, role, funkcje, integracje i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty narzędzi zewnętrznych, przygotowanie i migracja danych, dodatkowe integracje oraz dalsza opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Rozwiązanie dopasowane do Twojej <span>firmy.</span></h2></div><p>Technologię dobieramy do procesu sprzedaży, preferencji klienta, potrzebnych integracji, budżetu i złożoności projektu.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy wystarczą gotowe możliwości</span><h3>Gotowe narzędzia</h3><p>Istniejąca platforma może sprawdzić się przy standardowych potrzebach. Uzgodnimy możliwości konfiguracji, ograniczenia i koszty usług.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Rozwiązanie dedykowane</h3><p>Przy bardziej złożonych procesach możemy zaplanować system, np. z interfejsem Next.js oraz odpowiednio dobranym zapleczem i bazą danych.</p></article></div><div className="firm-info-strip"><strong>Co z danymi, rolami i integracjami?</strong><p>Ustalimy zakres dostępu, sposób importu danych oraz potrzebne połączenia. Możliwości, kierunek wymiany danych i koszty zależą od dostawców, ich API oraz uzgodnionego zakresu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Złożoność procesu, liczba funkcji i ról, integracje, ilość i jakość danych do przeniesienia oraz gotowość materiałów. Ustalimy również koszty usług zewnętrznych.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy CRM <span>dedykowany?</span></h2></div><div><p>Gotowe rozwiązanie może wystarczyć przy standardowych potrzebach. System dedykowany warto rozważyć, gdy proces lub integracje wymagają większego dopasowania. Dobór ustalimy po poznaniu projektu.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje system <span>CRM?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu procesu, funkcji, integracji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na dane, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i przygotowanie migracji mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="crm-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="crm-extras-title">Więcej niż gotowy <span>system.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z systemu i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym systemem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje system <span>CRM?</span></h2><p>Koszt zależy od procesu, funkcji, integracji, migracji danych i potrzebnych ról. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>System CRM</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, potrzebne integracje i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Systemy%20CRM#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
