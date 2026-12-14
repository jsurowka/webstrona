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
import '../aplikacje-webowe/web-app.css';
import '../automatyzacja-procesow/automation.css';
import './systems.css';

export const metadata: Metadata = {
  title: 'Dedykowane systemy dla firm | Web-Boost',
  description: 'Projektuję i tworzę dedykowane systemy dla firm. Poznaj zakres usługi, dobór technologii, etapy realizacji i sposób wyceny.',
  alternates: { canonical: '/aplikacje/dedykowane-systemy' },
};

const features = [
  { title: 'Procesy dopasowane do firmy', text: 'Projektujemy funkcje wokół rzeczywistych zadań, obiegu informacji i sposobu pracy zespołu.', icon: IconRoute },
  { title: 'Konta i uprawnienia', text: 'W uzgodnionym zakresie planujemy role użytkowników oraz dostęp do funkcji i danych.', icon: IconUsers },
  { title: 'Integracje i dane', text: 'Możemy połączyć system z wybranymi narzędziami oraz zaplanować przeniesienie potrzebnych danych.', icon: IconLink },
  { title: 'Raporty i rozwój', text: 'Dobieramy widoki, zestawienia i priorytety rozwoju do uzgodnionych potrzeb firmy.', icon: IconChartBar },
];
const deliverables = [
  ['Analiza potrzeb', 'Poznaję procesy, użytkowników, obecne narzędzia, cele oraz ograniczenia projektu.', IconUsers],
  ['Projekt systemu', 'Ustalamy role, ścieżki pracy, zakres danych, funkcje i potrzebne integracje.', IconLayoutGrid],
  ['Budowa i integracje', 'Tworzę uzgodnione widoki, logikę systemu, zaplecze i połączenia z innymi usługami.', IconCode],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze i uprawnienia oraz pomagam uruchomić rozwiązanie.', IconCircleCheck],
] as const;
const preparation = [
  ['Procesy i użytkownicy', 'Opisz sposób pracy, zadania zespołu, grupy użytkowników oraz problemy, które system ma rozwiązać.', IconUsers],
  ['Funkcje i priorytety', 'Przygotuj listę potrzebnych funkcji i wskaż, które są niezbędne na pierwszy etap.', IconAdjustments],
  ['Dane i integracje', 'Zbierz przykładowe dane, informacje o istniejących systemach oraz dokumentację potrzebnych integracji.', IconDatabase],
  ['Decyzje i ograniczenia', 'Określ oczekiwania dotyczące bezpieczeństwa, budżet, termin i osoby odpowiedzialne za akceptację.', IconSettings],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję firmę, procesy, użytkowników i cele systemu.', icon: IconMessageCircle },
  { title: 'Zakres i projekt', text: 'Ustalamy priorytety, role, widoki, integracje i sposób pracy.', icon: IconPalette },
  { title: 'Budowa systemu', text: 'Tworzę uzgodnione funkcje i integracje, konsultując kolejne etapy.', icon: IconCode },
  { title: 'Testy i wdrożenie', text: 'Sprawdzam scenariusze i pomagam uruchomić rozwiązanie.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy procesy, użytkowników, funkcje, integracje i kryteria odbioru.'],
  ['Projekt systemu', 'Planuję strukturę, role i uzgodnione widoki; omawiamy projekt oraz poprawki.'],
  ['Budowa i integracje', 'Tworzę zaakceptowane funkcje, zaplecze i połączenia z innymi systemami.'],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze i uprawnienia oraz pomagam uruchomić system.'],
];
const questions = [
  ['Czym jest dedykowany system?', 'To rozwiązanie projektowane pod uzgodnione potrzeby firmy, jej użytkowników i procesy. Może wykorzystywać również gotowe komponenty i usługi.'],
  ['Kiedy warto wybrać system na zamówienie?', 'Gdy gotowe narzędzia nie obsługują ważnych procesów lub ich ograniczenia utrudniają pracę. Wybór zależy od potrzeb, budżetu i możliwości utrzymania.'],
  ['Czy system może łączyć się z innymi narzędziami?', 'Tak, jeśli dostępne są odpowiednie metody integracji. Zakres, koszt i możliwości zależą od dokumentacji oraz warunków dostawców.'],
  ['Czy można przenieść dane z obecnego systemu?', 'Może to być możliwe po analizie formatu, jakości i dostępności danych. Zakres migracji oraz testy ustalamy osobno w projekcie.'],
  ['Ile kosztuje i jak długo powstaje system?', 'Zależy to od liczby funkcji, ról, integracji, danych, wymagań bezpieczeństwa i testów. Wycenę i harmonogram przygotowuję po analizie.'],
  ['Co dzieje się po wdrożeniu?', 'Otrzymasz instrukcję, konsultację i plan rozwoju. Hosting, monitoring, aktualizacje i dalsza opieka mogą być ustalone osobno.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji systemu.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze systemu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju systemu', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb Twojej firmy.', icon: IconRoute },
];

export default function CustomSystemsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page custom-systems-service">
      <ServiceBreadcrumb name="Dedykowane systemy" path="/aplikacje/dedykowane-systemy" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie dedykowanych systemów dopasowanych do procesów i potrzeb firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Dedykowane systemy</Label><h1>Twój sposób pracy. <span>Twój system.</span></h1><p>Projektuję i tworzę dedykowane systemy, które wspierają procesy Twojej firmy i potrzeby jej użytkowników.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza procesów</span><span>Dopasowane funkcje</span><span>Możliwość rozwoju</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>SYSTEM DLA FIRMY</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>UŻYTKOWNICY</small><strong>Zespół i uprawnienia</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>PROCESY</small><strong>Funkcje systemu</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>INFORMACJE</small><strong>Dane i raporty</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Dedykowane systemy</Label><h2>System dopasowany do Twojej <span>firmy.</span></h2></div><p>Funkcje planujemy wokół procesów, użytkowników i celów Twojej firmy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od potrzeb do działającego <span>systemu.</span></h2></div><p>Przed rozpoczęciem ustalamy funkcje, role, integracje, etapy prac i kryteria odbioru.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, licencji, usług zewnętrznych, migracji danych i dalszej opieki ustalamy indywidualnie.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Technologię dobieram do funkcji, złożoności systemu, budżetu, planów rozwoju i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy gotowe elementy pasują do potrzeb</span><h3>Gotowe komponenty</h3><p>Sprawdzone moduły i usługi mogą przyspieszyć realizację wybranych funkcji. Wspólnie omówimy ich ograniczenia, koszty i możliwości rozwoju.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy proces wymaga dopasowania</span><h3>Dedykowana aplikacja</h3><p>W zależności od projektu możemy wykorzystać np. Next.js i React oraz odpowiednio dobrane zaplecze i bazę danych. Ostateczny wybór zależy od wymagań i Twoich preferencji.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i obsługą błędów?</strong><p>Ustalamy logowanie, uprawnienia, ochronę danych, kopie zapasowe i odpowiedzialność za utrzymanie. Zakres zabezpieczeń i monitorowania dopasowujemy do sposobu użycia systemu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba funkcji i ról, złożoność procesów, integracje, migracja danych, wymagania bezpieczeństwa, zakres testów oraz dostępność materiałów i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy rozwiązanie <span>dedykowane?</span></h2></div><div><p>Gotowy system może wystarczyć przy standardowych procesach. Rozwiązanie dedykowane warto rozważyć, gdy potrzebne jest większe dopasowanie funkcji lub integracji. Wybór zależy od potrzeb firmy, budżetu i kosztów utrzymania.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>system?</span></h2></div><p>Harmonogram ustalamy po poznaniu funkcji, ról, integracji, potrzeb związanych z danymi i dostępności osób decyzyjnych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="systems-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="systems-extras-title">Więcej niż gotowy <span>system.</span></h2></div><p>Po wdrożeniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z rozwiązania i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje dedykowany <span>system?</span></h2><p>Koszt zależy od funkcji, ról, integracji, migracji danych i wymagań technicznych. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Dedykowane systemy</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Dedykowane%20systemy#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
