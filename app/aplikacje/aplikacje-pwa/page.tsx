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
import './pwa.css';

export const metadata: Metadata = {
  title: 'Aplikacje PWA – projektowanie i tworzenie | Web-Boost',
  description: 'Projektuję aplikacje PWA dostępne przez przeglądarkę. Poznaj możliwości instalacji, pracy offline, etapy realizacji i indywidualną wycenę.',
  alternates: { canonical: '/aplikacje/aplikacje-pwa' },
};

const features = [
  { title: 'Dostęp z przeglądarki', text: 'Użytkownik może otworzyć aplikację z linku na obsługiwanym telefonie, tablecie lub komputerze.', icon: IconDeviceMobile },
  { title: 'Instalacja na urządzeniu', text: 'Na zgodnych urządzeniach aplikację można dodać do ekranu głównego lub zainstalować; sposób zależy od przeglądarki i systemu.', icon: IconLayoutGrid },
  { title: 'Wybrane funkcje offline', text: 'Możemy zaplanować dostęp do wybranych zasobów bez sieci. Zakres działania i synchronizacji ustalamy dla projektu.', icon: IconDatabase },
  { title: 'Powiadomienia i integracje', text: 'Powiadomienia push i integracje można uwzględnić w projekcie, zależnie od urządzenia, przeglądarki oraz zgody użytkownika.', icon: IconLink },
];
const deliverables = [
  ['Analiza potrzeb', 'Poznaję użytkowników, urządzenia, kluczowe zadania oraz wymagania dotyczące dostępu offline.', IconUsers],
  ['Projekt UI/UX', 'Planuję responsywne widoki, nawigację, instalację i zachowanie aplikacji przy braku połączenia.', IconPalette],
  ['Budowa PWA', 'Tworzę lub dostosowuję aplikację, manifest oraz uzgodnione mechanizmy przechowywania i integracje.', IconCode],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze na wybranych urządzeniach i pomagam uruchomić rozwiązanie.', IconCircleCheck],
] as const;
const preparation = [
  ['Cel i użytkownicy', 'Opisz problem, odbiorców oraz urządzenia i przeglądarki, na których aplikacja ma być używana.', IconUsers],
  ['Funkcje offline', 'Wskaż treści i działania potrzebne bez sieci oraz oczekiwania dotyczące synchronizacji danych.', IconDatabase],
  ['Materiały i decyzje', 'Przygotuj nazwę, logo, materiały marki, treści i listę funkcji ważnych na start.', IconFileText],
  ['Dostępy i integracje', 'Na właściwym etapie przygotuj dostęp do istniejącej strony, hostingu oraz dokumentacji potrzebnych systemów.', IconKey],
] as const;
const steps = [
  { title: 'Analiza potrzeb', text: 'Poznaję użytkowników, urządzenia i najważniejsze funkcje aplikacji.', icon: IconMessageCircle },
  { title: 'Zakres i projekt', text: 'Ustalamy widoki, instalację, zachowanie offline i wymagane integracje.', icon: IconPalette },
  { title: 'Budowa PWA', text: 'Tworzę uzgodnione funkcje i konfiguruję potrzebne mechanizmy PWA.', icon: IconCode },
  { title: 'Testy i wdrożenie', text: 'Sprawdzam scenariusze na uzgodnionych urządzeniach i pomagam we wdrożeniu.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy cele, urządzenia, scenariusze instalacji i offline oraz potrzebne integracje.'],
  ['Projekt UI/UX', 'Planuję uzgodnione widoki i działanie na różnych rozmiarach ekranu; omawiamy poprawki.'],
  ['Development i integracje', 'Buduję funkcje oraz uzgodnione mechanizmy instalacji, pamięci podręcznej i połączeń z usługami.'],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze na wybranych urządzeniach, w tym zachowanie przy braku sieci.'],
];
const questions = [
  ['Czym jest aplikacja PWA?', 'To aplikacja wykorzystująca technologie webowe, która działa w przeglądarce i może oferować dodatkowe możliwości, takie jak instalacja czy wybrane funkcje offline.'],
  ['Czy PWA można zainstalować na telefonie?', 'Na zgodnych urządzeniach i w obsługiwanych przeglądarkach użytkownik może dodać aplikację do ekranu głównego. Sposób instalacji zależy od systemu i przeglądarki.'],
  ['Czy PWA zawsze działa bez internetu?', 'Nie. Dostęp offline wymaga zaprojektowania i wdrożenia odpowiednich mechanizmów. Zakres zależy od funkcji, danych i sposobu ich przechowywania.'],
  ['Czy PWA może wysyłać powiadomienia?', 'Może, jeśli uwzględnimy je w projekcie, użytkownik wyrazi zgodę, a dane urządzenie i przeglądarka obsługują wymagane funkcje.'],
  ['Czy PWA zastąpi aplikację natywną?', 'To zależy od potrzeb. PWA może być dobrym wyborem dla wielu usług, ale dostęp do funkcji urządzenia i zachowanie aplikacji różnią się między platformami.'],
  ['Ile kosztuje i jak długo powstaje PWA?', 'Zależy to od funkcji, zakresu offline, integracji, liczby urządzeń do testów i stanu istniejącego rozwiązania. Wycenę i harmonogram przygotowuję po analizie.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji aplikacji.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze aplikacji i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju aplikacji', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb produktu.', icon: IconRoute },
];

export default function PwaService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page pwa-service">
      <ServiceBreadcrumb name="Aplikacje PWA" path="/aplikacje/aplikacje-pwa" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie aplikacji PWA dostępnych w przeglądarce, dopasowanych do potrzeb użytkowników."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Aplikacje PWA</Label><h1>Twoja aplikacja. <span>Bliżej użytkownika.</span></h1><p>Projektuję aplikacje PWA, które łączą dostęp przez przeglądarkę z wygodą korzystania na telefonie, tablecie i komputerze.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Dostęp przez link</span><span>Możliwość instalacji</span><span>Wybrane funkcje offline</span></div></div>
        <div className="pwa-visual" aria-hidden="true"><div className="pwa-orbit pwa-orbit-one"/><div className="pwa-orbit pwa-orbit-two"/><div className="pwa-window"><div className="pwa-window-bar"><i/><i/><i/></div><div className="pwa-window-content"><small>PROGRESSIVE WEB APP</small><strong>Twoja usługa.<br/><em>Zawsze pod ręką.</em></strong><span/><span/><div className="pwa-window-grid"><i/><i/><i/></div></div></div><div className="pwa-phone"><div className="pwa-phone-top"/><div className="pwa-phone-icon"><IconDeviceMobile size={32} stroke={1.4}/></div><b>Twoja aplikacja</b><span/><span/><div className="pwa-phone-button">Otwórz</div></div><span className="pwa-dot pwa-dot-one"/><span className="pwa-dot pwa-dot-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Aplikacje PWA</Label><h2>Wygodny dostęp do Twoich <span>usług.</span></h2></div><p>Możliwości PWA dopasowujemy do potrzeb użytkowników oraz urządzeń i przeglądarek, z których korzystają.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do działającej <span>aplikacji.</span></h2></div><p>Przed rozpoczęciem ustalamy funkcje, docelowe urządzenia, zakres działania offline, integracje i etapy prac.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, licencji, usług zewnętrznych i dalszej opieki ustalamy osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Technologię dobieram do funkcji, urządzeń odbiorców, wymagań offline, budżetu i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy masz już aplikację</span><h3>Rozwój istniejącej aplikacji</h3><p>Istniejącą aplikację webową można rozbudować o wybrane funkcje PWA, jeśli jej technologia i architektura na to pozwalają. Najpierw ocenię stan obecnego rozwiązania.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy tworzysz nowy produkt</span><h3>Aplikacja od podstaw</h3><p>W zależności od potrzeb możemy wykorzystać np. Next.js i React, manifest aplikacji oraz service worker do uzgodnionych funkcji offline. Dobór technologii zależy od projektu i Twoich preferencji.</p></article></div><div className="firm-info-strip"><strong>Co z offline i bezpieczeństwem danych?</strong><p>Ustalamy, jakie zasoby mogą być przechowywane lokalnie, jak aktualizować aplikację i co robić w razie utraty połączenia. Zakres zabezpieczeń i utrzymania dopasowujemy do projektu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba funkcji, zakres offline i synchronizacji, obsługiwane urządzenia, integracje, stan istniejącej aplikacji oraz dostępność materiałów i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>PWA czy aplikacja <span>natywna?</span></h2></div><div><p>PWA może sprawdzić się, gdy zależy Ci na dostępie przez przeglądarkę i możliwości instalacji. Jeśli potrzebujesz specyficznych funkcji systemu lub dystrybucji w sklepach, warto porównać ją z aplikacją natywną. Wybór zależy od wymagań i platform docelowych.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>aplikacja PWA?</span></h2></div><p>Harmonogram ustalamy po poznaniu funkcji, zakresu offline, urządzeń do testów oraz dostępności materiałów i osób decyzyjnych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="pwa-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="pwa-extras-title">Więcej niż gotowa <span>aplikacja.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z aplikacji i zaplanować jej rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>aplikacja PWA?</span></h2><p>Koszt zależy od funkcji, zakresu offline, integracji, liczby urządzeń do testów i stanu obecnej aplikacji. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Aplikacje PWA</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Aplikacje%20PWA#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
