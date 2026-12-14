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
import './automation.css';

export const metadata: Metadata = {
  title: 'Automatyzacja procesów biznesowych | Web-Boost',
  description: 'Automatyzuję procesy biznesowe i łączę narzędzia używane w firmie. Poznaj przykłady automatyzacji, etapy współpracy i sposób wyceny.',
  alternates: { canonical: '/aplikacje/automatyzacja-procesow' },
};

const features = [
  { title: 'Zapytania i sprzedaż', text: 'Nowe zapytanie może trafić do CRM, a odpowiednia osoba otrzymać powiadomienie o kolejnym zadaniu.', icon: IconUsers },
  { title: 'Dane między systemami', text: 'Możemy zaplanować przekazywanie uzgodnionych danych między formularzem, sklepem, CRM lub innymi narzędziami.', icon: IconLink },
  { title: 'Dokumenty i powiadomienia', text: 'Po określonym zdarzeniu proces może przygotować dokument lub wysłać informację do wskazanej osoby.', icon: IconFileText },
  { title: 'Kontrola i wyjątki', text: 'Ustalamy reguły, warunki akceptacji, obsługę błędów i sposób informowania o nieudanych działaniach.', icon: IconShieldCheck },
];
const deliverables = [
  ['Analiza procesu', 'Poznaję obecny przebieg pracy, uczestników, systemy oraz powtarzalne czynności i wyjątki.', IconUsers],
  ['Projekt automatyzacji', 'Ustalamy zdarzenia, reguły, przepływ danych, punkty kontroli oraz zakres integracji.', IconRoute],
  ['Konfiguracja lub development', 'Buduję uzgodniony przepływ i połączenia, korzystając z dobranych narzędzi lub kodu.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze, w tym błędy i wyjątki, oraz pomagam uruchomić rozwiązanie.', IconCircleCheck],
] as const;
const preparation = [
  ['Opis obecnej pracy', 'Przygotuj opis powtarzalnych czynności: co je rozpoczyna, kto uczestniczy i jaki ma być rezultat.', IconFileText],
  ['Przykłady i wyjątki', 'Zbierz przykładowe dane oraz opisz przypadki wymagające decyzji człowieka i najczęstsze problemy.', IconAdjustments],
  ['Systemy i dostępy', 'Wskaż używane narzędzia, ich właścicieli, dokumentację integracji i potrzebne dostępy na właściwym etapie.', IconKey],
  ['Priorytety i decyzje', 'Określ cel, oczekiwany zakres, ograniczenia budżetowe i osoby odpowiedzialne za akceptację.', IconUsers],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję proces, używane systemy i miejsca, w których powstaje powtarzalna praca.', icon: IconMessageCircle },
  { title: 'Projekt przepływu', text: 'Ustalamy reguły, integracje, wyjątki oraz zakres kontroli człowieka.', icon: IconRoute },
  { title: 'Budowa i konfiguracja', text: 'Tworzę i konfiguruję uzgodnione połączenia oraz działania.', icon: IconCode },
  { title: 'Testy i wdrożenie', text: 'Sprawdzam scenariusze, przekazuję instrukcję i pomagam uruchomić proces.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy przebieg procesu, jego właścicieli, źródła danych, wyjątki i kryteria odbioru.'],
  ['Projekt przepływu', 'Planuję działania, warunki, integracje, punkty kontroli i sposób postępowania w razie błędu.'],
  ['Konfiguracja i budowa', 'Wdrażam uzgodnione reguły oraz połączenia z narzędziami w zakresie projektu.'],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze na danych testowych i pomagam w bezpiecznym uruchomieniu.'],
];
const questions = [
  ['Czym jest automatyzacja procesów?', 'To zaplanowanie działań wykonywanych przez system po określonym zdarzeniu lub według harmonogramu, na przykład przekazanie zapytania do CRM i powiadomienie zespołu.'],
  ['Jakie zadania można zautomatyzować?', 'Na przykład przekazywanie danych między narzędziami, tworzenie zadań, powiadomienia czy przygotowanie dokumentów. Możliwości zależą od procesu i używanych systemów.'],
  ['Czy automatyzacja może wymagać akceptacji pracownika?', 'Tak. W uzgodnionym zakresie możemy zaplanować etap akceptacji lub przekazanie nietypowych przypadków do ręcznej obsługi.'],
  ['Co dzieje się w razie błędu?', 'Przed wdrożeniem ustalamy sposób wykrywania błędów, powiadamiania, ewentualnego ponowienia oraz odpowiedzialność za reakcję. Szczegóły zależą od systemów i zakresu projektu.'],
  ['Czy każde narzędzie da się połączyć?', 'Nie zawsze. Możliwości zależą od dostępnych interfejsów, uprawnień, ograniczeń i warunków dostawców. Sprawdzę je podczas analizy.'],
  ['Ile kosztuje i jak długo trwa wdrożenie?', 'Zależy to od liczby systemów, reguł i wyjątków, dostępności danych, integracji oraz testów. Wycenę i harmonogram przygotowuję po poznaniu procesu.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionego rozwiązania i postępowania w opisanych sytuacjach.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze procesu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju automatyzacji', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb Twojej firmy.', icon: IconRoute },
];

export default function AutomationService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page automation-service">
      <ServiceBreadcrumb name="Automatyzacja procesów" path="/aplikacje/automatyzacja-procesow" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i wdrażanie automatyzacji procesów biznesowych oraz integracji narzędzi wykorzystywanych przez firmę."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Automatyzacja procesów</Label><h1>Mniej powtarzalnych zadań. <span>Więcej przestrzeni na rozwój.</span></h1><p>Projektuję automatyzacje, które łączą narzędzia i pomagają usprawnić powtarzalne procesy w Twojej firmie.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza procesu</span><span>Integracje</span><span>Kontrola działania</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>PRZEPŁYW PRACY</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ZDARZENIE</small><strong>Nowe zapytanie</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>REGUŁA</small><strong>Sprawdź dane</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>DZIAŁANIE</small><strong>Utwórz zadanie</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Automatyzacja procesów</Label><h2>Procesy, które wspierają Twoją <span>firmę.</span></h2></div><p>Automatyzację dopasowujemy do sposobu pracy zespołu, dostępnych danych i wykorzystywanych narzędzi.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do sprawnego <span>przepływu.</span></h2></div><p>Przed rozpoczęciem ustalamy cel procesu, reguły, integracje, sposób kontroli i kryteria odbioru.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, licencji, usług zewnętrznych i dalszej opieki ustalamy osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Narzędzia dobieram do procesu, możliwości integracji, wymagań bezpieczeństwa, budżetu i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzeby są standardowe</span><h3>Gotowe platformy</h3><p>Przy typowych przepływach możemy wykorzystać platformę automatyzacji lub gotowe integracje. Omówimy ich ograniczenia, limity, koszty i zależność od dostawców.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz niestandardowej logiki</span><h3>Dedykowana automatyzacja</h3><p>Gdy gotowe narzędzia nie wystarczą, możemy przygotować rozwiązanie oparte na kodzie i dostępnych API. Technologię dobierzemy do procesu, systemów i planów rozwoju.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i obsługą błędów?</strong><p>Ustalamy zakres dostępów, sposób obsługi danych, wykrywanie błędów, powiadomienia oraz odpowiedzialność za nadzór. Procedury ponowień i kontroli dopasowujemy do procesu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba systemów, reguł i wyjątków, jakość danych, możliwości integracji, wymagania bezpieczeństwa, zakres testów oraz dostępność dostępów i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy rozwiązanie <span>dedykowane?</span></h2></div><div><p>Gotowe narzędzie może wystarczyć do prostego połączenia usług. Dedykowane rozwiązanie warto rozważyć przy bardziej złożonych regułach lub szczególnych wymaganiach. Wybór zależy od możliwości systemów, kosztów i potrzeb firmy.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>automatyzacja?</span></h2></div><p>Harmonogram ustalamy po poznaniu procesu, systemów, wyjątków, potrzebnych dostępów oraz osób podejmujących decyzje.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="automation-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="automation-extras-title">Więcej niż gotowy <span>przepływ.</span></h2></div><p>Po wdrożeniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z automatyzacji i zaplanować jej rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>automatyzacja?</span></h2><p>Koszt zależy od liczby systemów, reguł, wyjątków, integracji i zakresu testów. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Automatyzacja procesów</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Automatyzacja%20proces%C3%B3w#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
