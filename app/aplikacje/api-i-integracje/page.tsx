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
import './integrations.css';

export const metadata: Metadata = {
  title: 'API i integracje systemów dla firm | Web-Boost',
  description: 'Projektuję API i integracje aplikacji, sklepów oraz systemów firmowych. Poznaj możliwości wymiany danych, etapy współpracy i sposób wyceny.',
  alternates: { canonical: '/aplikacje/api-i-integracje' },
};

const features = [
  { title: 'Systemy firmowe', text: 'Możemy połączyć CRM, ERP lub inne narzędzia, aby przekazywać uzgodnione informacje między systemami.', icon: IconDatabase },
  { title: 'Sklepy i usługi zewnętrzne', text: 'W zakresie projektu możemy zaplanować wymianę danych sklepu z magazynem, kurierem czy operatorem płatności.', icon: IconLink },
  { title: 'Własne API', text: 'Projektuję interfejsy API pozwalające uzgodnionym aplikacjom pobierać lub przekazywać potrzebne dane.', icon: IconCode },
  { title: 'Nadzór nad wymianą', text: 'Ustalamy uprawnienia, walidację, monitorowanie oraz sposób reagowania na błędy i zmiany w usługach.', icon: IconShieldCheck },
];
const deliverables = [
  ['Analiza systemów', 'Poznaję cel połączenia, źródła danych, dokumentację, dostępne metody integracji i ograniczenia dostawców.', IconUsers],
  ['Projekt wymiany danych', 'Ustalamy zakres i kierunek danych, częstotliwość aktualizacji, mapowanie pól oraz scenariusze błędów.', IconRoute],
  ['Budowa i konfiguracja', 'Tworzę uzgodnione API lub integrację oraz konfiguruję wymagane połączenia i uprawnienia.', IconCode],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze, w tym błędy, i pomagam uruchomić rozwiązanie.', IconCircleCheck],
] as const;
const preparation = [
  ['Systemy i cel', 'Wskaż aplikacje do połączenia, właścicieli systemów i efekt, jaki ma dać wymiana danych.', IconLayoutGrid],
  ['Dane i reguły', 'Przygotuj przykładowe dane, listę pól, kierunek przepływu i oczekiwaną częstotliwość aktualizacji.', IconDatabase],
  ['Dokumentacja i dostępy', 'Na właściwym etapie przygotuj dokumentację API, konta testowe i odpowiednie uprawnienia.', IconKey],
  ['Decyzje i ograniczenia', 'Określ wymagania bezpieczeństwa, budżet, termin oraz osoby odpowiedzialne za akceptację.', IconUsers],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję systemy, potrzeby oraz możliwości i ograniczenia ich połączenia.', icon: IconMessageCircle },
  { title: 'Projekt integracji', text: 'Ustalamy dane, kierunki przepływu, dostęp i obsługę błędów.', icon: IconRoute },
  { title: 'Budowa połączenia', text: 'Tworzę lub konfiguruję uzgodnione API i integracje.', icon: IconCode },
  { title: 'Testy i wdrożenie', text: 'Sprawdzam scenariusze, przekazuję instrukcję i pomagam uruchomić integrację.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Sprawdzam dokumentację, dostępy, limity, źródła danych i cel połączenia.'],
  ['Projekt wymiany', 'Ustalamy mapowanie pól, kierunek przepływu, harmonogram synchronizacji oraz obsługę błędów.'],
  ['Budowa i konfiguracja', 'Tworzę uzgodnione połączenie, API i mechanizmy kontroli przewidziane w zakresie.'],
  ['Testy i uruchomienie', 'Sprawdzam wymianę danych i uzgodnione scenariusze awaryjne, a następnie pomagam we wdrożeniu.'],
];
const questions = [
  ['Czym jest API?', 'API to sposób, w jaki programy udostępniają innym aplikacjom określone dane lub funkcje. Konkretne możliwości zależą od dokumentacji i uprawnień dostawcy.'],
  ['Jakie systemy można zintegrować?', 'Na przykład sklep, CRM, ERP, system wysyłek lub płatności, jeśli oferują odpowiednie możliwości połączenia i dostęp. Zakres weryfikuję podczas analizy.'],
  ['Czy integracja działa w czasie rzeczywistym?', 'Częstotliwość zależy od potrzeb i możliwości systemów. Możemy rozważyć zdarzenia, np. webhooki, albo synchronizację cykliczną, jeśli są dostępne.'],
  ['Co jeśli system nie ma API?', 'Możliwe są inne metody wymiany, np. import i eksport plików, jeśli wspierają je systemy. Dostępne opcje i ograniczenia sprawdzamy indywidualnie.'],
  ['Co dzieje się w razie błędu lub zmiany API?', 'Ustalamy sposób wykrywania błędów, powiadamiania i ewentualnych ponowień. Zmiany po stronie dostawcy mogą wymagać aktualizacji integracji i osobnej opieki.'],
  ['Ile kosztuje i jak długo trwa integracja?', 'Zależy to od liczby systemów, jakości dokumentacji, zakresu danych, uprawnień, limitów, złożoności i testów. Wycenę i harmonogram przygotowuję po analizie.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionego rozwiązania i postępowania w opisanych sytuacjach.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze integracji i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju integracji', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb Twojej firmy.', icon: IconRoute },
];

export default function IntegrationsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page integrations-service">
      <ServiceBreadcrumb name="API i integracje" path="/aplikacje/api-i-integracje" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie API oraz integracja aplikacji i systemów wykorzystywanych przez firmę."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>API i integracje</Label><h1>Połącz systemy. <span>Uwolnij przepływ danych.</span></h1><p>Projektuję API i integracje, które pomagają Twoim aplikacjom i systemom wymieniać potrzebne dane.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Połączenie systemów</span><span>Wymiana danych</span><span>Kontrola działania</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>WYMIANA DANYCH</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ŹRÓDŁO</small><strong>Sklep internetowy</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>POŁĄCZENIE</small><strong>Integracja API</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>ODBIORCA</small><strong>System firmowy</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>API i integracje</Label><h2>Systemy, które współpracują z Twoją <span>firmą.</span></h2></div><p>Integrację dopasowujemy do celu, dostępnych danych, ograniczeń dostawców i sposobu pracy firmy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do połączenia <span>systemów.</span></h2></div><p>Przed rozpoczęciem ustalamy cel integracji, zakres danych, systemy, sposób kontroli i kryteria odbioru.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, licencji, usług zewnętrznych i dalszej opieki ustalamy osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Technologię dobieram do możliwości systemów, rodzaju danych, wymagań bezpieczeństwa, budżetu i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy systemy mają gotowe połączenia</span><h3>Gotowe integracje</h3><p>Gotowy łącznik lub platforma integracyjna mogą wystarczyć przy standardowych potrzebach. Omówimy dostępne funkcje, limity, koszty i zależność od dostawców.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy połączenie wymaga dopasowania</span><h3>Dedykowane API i integracje</h3><p>Możemy stworzyć własne API lub połączyć usługi przez dostępne interfejsy, np. REST i webhooki. Sposób komunikacji dobieramy do dokumentacji i potrzeb projektu.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i obsługą błędów?</strong><p>Ustalamy uwierzytelnianie, zakres uprawnień, walidację danych, wykrywanie błędów i odpowiedzialność za nadzór. Ponowienia i zapobieganie duplikatom dopasowujemy do zakresu integracji.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba systemów i pól, jakość dokumentacji i danych, limity API, wymagania bezpieczeństwa, zakres testów oraz dostępność uprawnień i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy rozwiązanie <span>dedykowane?</span></h2></div><div><p>Gotowy łącznik może wystarczyć przy typowej wymianie danych. Dedykowaną integrację warto rozważyć przy niestandardowych regułach lub własnym API. Wybór zależy od możliwości systemów, kosztów i potrzeb firmy.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>integracja?</span></h2></div><p>Harmonogram ustalamy po poznaniu systemów, dokumentacji, zakresu danych, potrzebnych dostępów oraz osób podejmujących decyzje.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="integrations-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="integrations-extras-title">Więcej niż gotowe <span>połączenie.</span></h2></div><p>Po wdrożeniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z integracji i zaplanować jej rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>integracja?</span></h2><p>Koszt zależy od liczby systemów, dokumentacji, zakresu danych, dostępów i testów. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>API i integracje</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=API%20i%20integracje#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
