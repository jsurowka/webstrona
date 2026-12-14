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
import '../dashboardy-i-raporty/dashboard.css';
import './web-app.css';

export const metadata: Metadata = {
  title: 'Aplikacje webowe dla firm | Web-Boost',
  description: 'Projektuję i tworzę aplikacje webowe dopasowane do potrzeb firmy. Poznaj zakres usługi, technologie, etapy realizacji i wycenę.',
  alternates: { canonical: '/aplikacje/aplikacje-webowe' },
};

const features = [
  { title: 'Funkcje dopasowane do procesu', text: 'Projektujemy funkcje wokół konkretnych zadań użytkowników i sposobu pracy Twojej firmy.', icon: IconLayoutGrid },
  { title: 'Dostęp z przeglądarki', text: 'Aplikacja może działać na komputerach, tabletach i telefonach, bez instalowania tradycyjnego programu.', icon: IconDeviceMobile },
  { title: 'Konta i uprawnienia', text: 'W uzgodnionym zakresie planujemy logowanie, role i dostęp do danych odpowiedni dla użytkowników.', icon: IconKey },
  { title: 'Integracje i automatyzacje', text: 'Możemy połączyć aplikację z wybranymi usługami i ograniczyć ręczne wykonywanie powtarzalnych zadań.', icon: IconLink },
];
const deliverables = [
  ['Analiza i zakres', 'Poznaję cel produktu, potrzeby użytkowników, procesy i priorytety funkcji.', IconLayoutGrid],
  ['Projekt UI/UX', 'Planuję ścieżki użytkownika, strukturę i wygląd uzgodnionych widoków.', IconPalette],
  ['Budowa i integracje', 'Tworzę interfejs, logikę aplikacji oraz uzgodnione połączenia z systemami.', IconCode],
  ['Testy i wdrożenie', 'Sprawdzam działanie uzgodnionych funkcji i pomagam uruchomić aplikację.', IconCircleCheck],
] as const;
const preparation = [
  ['Cel i użytkownicy', 'Opisz problem, który aplikacja ma rozwiązywać, oraz osoby, które będą z niej korzystać.', IconUsers],
  ['Funkcje i priorytety', 'Przygotuj listę potrzebnych funkcji i wskaż, które są niezbędne na start.', IconLayoutGrid],
  ['Materiały i dane', 'Zbierz materiały marki, przykładowe dane, opisy procesów oraz inspiracje i wymagania.', IconFileText],
  ['Dostępy i integracje', 'Na odpowiednim etapie przygotuj dostępy i dokumentację systemów, które mają zostać połączone.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję cel, użytkowników oraz procesy, które ma wspierać aplikacja.', icon: IconMessageCircle },
  { title: 'Plan i projekt', text: 'Ustalamy zakres, priorytety, ścieżki użytkowników i wygląd.', icon: IconPalette },
  { title: 'Development', text: 'Tworzę aplikację i uzgodnione integracje, konsultując kolejne etapy.', icon: IconCode },
  { title: 'Testy i wdrożenie', text: 'Sprawdzam uzgodnione funkcje i pomagam uruchomić produkt.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy cel, użytkowników, najważniejsze funkcje i integracje oraz sposób współpracy.'],
  ['Projekt UI/UX', 'Przygotowuję strukturę i uzgodnione widoki; omawiamy projekt oraz poprawki.'],
  ['Development i integracje', 'Buduję zaakceptowane funkcje, zaplecze aplikacji i połączenia przewidziane w zakresie.'],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze i poziomy dostępu oraz przygotowuję aplikację do uruchomienia.'],
];
const questions = [
  ['Czym jest aplikacja webowa?', 'To program dostępny przez przeglądarkę, który pozwala użytkownikom wykonywać określone zadania, na przykład zarządzać rezerwacjami, danymi lub obsługą klientów.'],
  ['Czy potrzebuję dokładnej specyfikacji?', 'Nie. Możemy zacząć od celu i opisu problemu, a następnie wspólnie ustalić użytkowników, najważniejsze funkcje oraz zakres pierwszej wersji.'],
  ['Czy aplikacja może łączyć się z innymi systemami?', 'Tak, jeśli wybrane usługi oferują odpowiednie możliwości integracji. Zakres, koszt i warunki zależą od dostępnych interfejsów oraz dostawców.'],
  ['Czy aplikacja będzie działać na telefonie?', 'Projektuję responsywny interfejs dostosowany do uzgodnionych urządzeń i scenariuszy korzystania z aplikacji.'],
  ['Ile kosztuje i jak długo powstaje aplikacja?', 'Zależy to między innymi od funkcji, projektu, integracji, ról użytkowników i dostępności materiałów. Wycenę i harmonogram przygotowuję po poznaniu zakresu.'],
  ['Co dzieje się po wdrożeniu?', 'Otrzymasz instrukcję, konsultację i plan rozwoju. Dalsza opieka, aktualizacje i nowe funkcje mogą być ustalone osobno.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji aplikacji.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze aplikacji i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju aplikacji', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb produktu.', icon: IconRoute },
];

export default function WebApplicationsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page web-app-service">
      <ServiceBreadcrumb name="Aplikacje webowe" path="/aplikacje/aplikacje-webowe" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie aplikacji webowych dopasowanych do potrzeb firmy i jej użytkowników."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Aplikacje webowe</Label><h1>Aplikacje, które pracują na Twój <span>pomysł.</span></h1><p>Projektuję i tworzę aplikacje webowe, które wspierają procesy firmy i odpowiadają na potrzeby użytkowników.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Dopasowane funkcje</span><span>Intuicyjna obsługa</span><span>Integracje</span></div></div>
        <div className="booking-visual dashboard-visual" aria-hidden="true"><div className="booking-back"/><div className="booking-window"><div className="booking-bar"><span/><span/><span/><i/></div><div className="booking-body"><div className="booking-copy"><small>APLIKACJA WEBOWA</small><strong>Twój pomysł.<br/><em>Działający produkt.</em></strong><span/><span/><b>Otwórz aplikację <IconArrowUpRight size={14}/></b></div><div className="dashboard-card"><div className="dashboard-card-top"><IconLayoutGrid size={18}/><span>Panel aplikacji</span></div><div className="dashboard-card-body"><div className="dashboard-card-lines"><i/><i/></div><div className="webapp-tiles"><i/><i/><i/><i/></div></div></div></div><div className="booking-footer"><span>Funkcje</span><span>Użytkownicy</span><span>Integracje</span></div></div><div className="booking-badge"><IconCode size={38} stroke={1.25}/></div><span className="booking-node booking-node-one"/><span className="booking-node booking-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Aplikacje webowe</Label><h2>Rozwiązanie dopasowane do Twojego <span>biznesu.</span></h2></div><p>Każda aplikacja powstaje wokół konkretnych zadań, użytkowników i celów projektu.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do działającej <span>aplikacji.</span></h2></div><p>Przed rozpoczęciem ustalamy cele, funkcje, integracje, etapy i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, licencji, usług zewnętrznych, dodatkowych integracji i dalszej opieki mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Technologię dobieram do funkcji, złożoności projektu, budżetu, planów rozwoju oraz preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy liczy się szybki start</span><h3>Gotowe rozwiązania</h3><p>Dla prostszych potrzeb gotowa platforma lub wybrane moduły mogą skrócić realizację. Wspólnie omówimy ich ograniczenia, licencje i możliwości rozwoju.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnego produktu</span><h3>Rozwiązanie dedykowane</h3><p>Przy złożonych wymaganiach możemy wykorzystać np. Next.js i React w interfejsie oraz odpowiednio dobrane zaplecze i bazę danych. Ostateczny wybór zależy od projektu i Twoich preferencji.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i utrzymaniem?</strong><p>Ustalamy sposób logowania, uprawnienia, kopie zapasowe, hosting i odpowiedzialność za utrzymanie. Zakres zabezpieczeń i dalszej opieki dopasowujemy do potrzeb aplikacji.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba i złożoność funkcji, projekt interfejsu, role użytkowników, integracje, dostępność materiałów oraz oczekiwania dotyczące bezpieczeństwa i rozwoju.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowa platforma czy aplikacja <span>dedykowana?</span></h2></div><div><p>Gotowa platforma może wystarczyć przy standardowych potrzebach. Aplikację dedykowaną warto rozważyć, gdy procesy lub funkcje wymagają większego dopasowania. Wybór ustalimy po poznaniu celów, ograniczeń i budżetu.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>aplikacja?</span></h2></div><p>Harmonogram ustalamy indywidualnie po poznaniu funkcji, integracji, dostępności materiałów i osób decyzyjnych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="web-app-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="web-app-extras-title">Więcej niż gotowa <span>aplikacja.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z aplikacji i zaplanować jej rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>aplikacja?</span></h2><p>Koszt zależy od funkcji, projektu, integracji i wymagań technicznych. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Aplikacje webowe</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Aplikacje%20webowe#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Portfolio</Label><h2>Poznaj powiązany <span>projekt.</span></h2></div><div><p>Zobacz przykład pracy związanej z tą usługą.</p><a className="firm-outline" href="/portfolio#radar-dotacji">Zobacz aplikację Radar Dotacji <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
