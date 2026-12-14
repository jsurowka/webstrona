import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconCalendar, IconCalendarCheck, IconCircleCheck, IconClock, IconCode, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconLink, IconMail, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './booking.css';

export const metadata: Metadata = {
  title: 'Systemy rezerwacji online dla firm | Web-Boost',
  description: 'Projektuję systemy rezerwacji online dopasowane do usług i sposobu pracy firmy. Poznaj zakres funkcji i etapy współpracy.',
  alternates: { canonical: '/aplikacje/systemy-rezerwacji' },
};

const features = [
  { title: 'Rezerwacja online', text: 'Klient może wybrać usługę i dostępny termin w uzgodnionym procesie rezerwacji.', icon: IconCalendarCheck },
  { title: 'Dostępność pod kontrolą', text: 'Wspólnie ustalamy zasady godzin pracy, czasu trwania usług i dostępności zasobów.', icon: IconClock },
  { title: 'Wygoda na różnych ekranach', text: 'Widoki rezerwacji i uzgodnionego panelu dostosowuję do telefonów i komputerów.', icon: IconDeviceMobile },
  { title: 'Powiadomienia i integracje', text: 'W zależności od projektu możemy przewidzieć potwierdzenia, przypomnienia lub połączenia z innymi narzędziami.', icon: IconMail },
];
const deliverables = [
  ['Analiza procesu', 'Ustalamy usługi, zasoby, zasady dostępności, odwołania oraz potrzeby klientów i zespołu.', IconLayoutGrid],
  ['Projekt interfejsu', 'Planuję ścieżkę rezerwacji, potrzebne widoki oraz sposób zarządzania terminami.', IconPalette],
  ['Wdrożenie i integracje', 'Buduję uzgodnione funkcje i, jeśli ustalimy, konfiguruję połączenia z wybranymi usługami.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze rezerwacji oraz pomagam uruchomić system po akceptacji.', IconCircleCheck],
] as const;
const preparation = [
  ['Usługi i zasady', 'Lista usług, czas ich trwania, godziny pracy, zasady zmian i odwołań oraz dostępność osób lub zasobów.', IconClock],
  ['Klienci i zespół', 'Informacje o użytkownikach, sposobie obsługi rezerwacji oraz potrzebnych rolach i uprawnieniach.', IconUsers],
  ['Materiały i komunikacja', 'Logo, kolory, treści oraz informacje, jakie potwierdzenia i przypomnienia mają być wysyłane.', IconFileText],
  ['Dostępy i integracje', 'W odpowiednim momencie dostęp do strony, hostingu oraz dokumentacji i kont usług, które mają zostać połączone.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję Twoje usługi, sposób pracy i potrzeby klientów.', icon: IconMessageCircle },
  { title: 'Plan i projekt', text: 'Ustalamy zasady rezerwacji, dostępność oraz potrzebne widoki.', icon: IconPalette },
  { title: 'Budowa i integracje', text: 'Wdrażam uzgodnione funkcje i połączenia z innymi narzędziami.', icon: IconCode },
  { title: 'Testy i uruchomienie', text: 'Sprawdzam uzgodnione scenariusze i pomagam uruchomić system.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy zasady dostępności, role, powiadomienia, integracje oraz odpowiedzialność za materiały.'],
  ['Struktura i projekt', 'Planuję proces rezerwacji i widoki; omawiamy projekt oraz uzgodnione poprawki.'],
  ['Budowa i integracje', 'Wdrażam zaakceptowany system, panel i połączenia przewidziane w zakresie.'],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze, w tym rezerwację, zmianę lub odwołanie, jeśli są w zakresie.'],
];
const questions = [
  ['Czy system może obsługiwać kilka usług lub pracowników?', 'Tak, jeśli uzgodnimy taki zakres. Przed wyceną ustalimy dostępność, czas trwania usług oraz sposób przydzielania terminów i zasobów.'],
  ['Czy klienci mogą otrzymywać potwierdzenia i przypomnienia?', 'Tak, możemy zaplanować powiadomienia e-mail lub SMS. Zakres, dostawcę, koszty wysyłki i sposób konfiguracji ustalimy przed wdrożeniem.'],
  ['Czy system może łączyć się z kalendarzem lub płatnościami?', 'Może, jeśli uzgodnimy integrację. Możliwości, koszt i sposób synchronizacji zależą od wybranej usługi, dostępnego API oraz potrzeb projektu.'],
  ['Czy klient może zmienić lub odwołać rezerwację?', 'Tak, takie funkcje mogą być częścią systemu. Wspólnie ustalimy zasady, terminy i sposób powiadamiania o zmianach.'],
  ['Ile kosztuje i jak długo powstaje system?', 'Cena i termin zależą od zasad rezerwacji, liczby ról, integracji, powiadomień i dostępności materiałów. Wycenę i harmonogram przygotuję po poznaniu zakresu.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji systemu i zarządzania terminami.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze systemu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju systemu', text: 'Przygotuję propozycje kolejnych działań dopasowanych do sposobu pracy Twojej firmy.', icon: IconRoute },
];

export default function BookingService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page booking-service">
      <ServiceBreadcrumb name="Systemy rezerwacji" path="/aplikacje/systemy-rezerwacji" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie systemów rezerwacji online dopasowanych do usług i sposobu pracy firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Systemy rezerwacji</Label><h1>Terminy, które układają się po Twojej <span>myśli.</span></h1><p>Projektuję systemy rezerwacji online dopasowane do Twoich usług, dzięki którym klienci mogą wygodnie wybierać dostępne terminy.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o systemie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Rezerwacje online</span><span>Zasady dostępności</span><span>Możliwość integracji</span></div></div>
        <div className="booking-visual" aria-hidden="true"><div className="booking-back"/><div className="booking-window"><div className="booking-bar"><span/><span/><span/><i/></div><div className="booking-body"><div className="booking-copy"><small>REZERWACJE ONLINE</small><strong>Wybierz usługę.<br/><em>Znajdź termin.</em></strong><span/><span/><b>Zarezerwuj termin <IconArrowUpRight size={14}/></b></div><div className="booking-calendar"><div className="booking-calendar-top"><IconCalendar size={18}/><span>Terminy</span></div><div className="booking-calendar-grid"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div><div className="booking-footer"><span>Usługa</span><span>Termin</span><span>Potwierdzenie</span></div></div><div className="booking-badge"><IconCalendarCheck size={38} stroke={1.25}/></div><span className="booking-node booking-node-one"/><span className="booking-node booking-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>System rezerwacji</Label><h2>Prostsza droga od wyboru do <span>spotkania.</span></h2></div><p>System planujemy wokół Twoich usług i sposobu pracy, aby rezerwacja była czytelna dla klientów i wygodna w obsłudze.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od zasad do działającego <span>systemu.</span></h2></div><p>Przed rozpoczęciem ustalamy proces rezerwacji, role, funkcje, integracje i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty usług zewnętrznych, wysyłki SMS, dodatkowych integracji, dalszej opieki i rozbudowy mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Rozwiązanie dopasowane do Twojej <span>firmy.</span></h2></div><p>Technologię dobieramy do zasad rezerwacji, preferencji klienta, potrzebnych integracji, budżetu i złożoności projektu.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy wystarczą gotowe możliwości</span><h3>Gotowe narzędzia</h3><p>Istniejąca platforma lub rozszerzenie może sprawdzić się przy prostszych zasadach. Uzgodnimy możliwości konfiguracji, ograniczenia i koszty usług.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Rozwiązanie dedykowane</h3><p>Przy bardziej złożonych zasadach możemy zaplanować indywidualny system, np. z interfejsem Next.js oraz odpowiednio dobranym zapleczem i bazą danych.</p></article></div><div className="firm-info-strip"><strong>Co z kalendarzem, płatnościami i powiadomieniami?</strong><p>Możemy ustalić integrację z wybranymi usługami. Dostępność, kierunek synchronizacji oraz koszty zależą od dostawców, ich API i uzgodnionego zakresu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba usług i zasobów, zasady dostępności, role użytkowników, płatności, powiadomienia, integracje, migracja danych i gotowość materiałów. Ustalimy również koszty usług zewnętrznych.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy system <span>dedykowany?</span></h2></div><div><p>Gotowe rozwiązanie może wystarczyć przy standardowych potrzebach. System dedykowany warto rozważyć, gdy proces lub integracje wymagają większego dopasowania. Dobór ustalimy po poznaniu projektu.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje system <span>rezerwacji?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu zasad, funkcji, integracji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na zasady rezerwacji, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i konfiguracja usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="booking-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="booking-extras-title">Więcej niż gotowy <span>system.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z systemu i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym systemem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje system <span>rezerwacji?</span></h2><p>Koszt zależy od zasad dostępności, funkcji, integracji i potrzebnych ról. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>System rezerwacji</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, potrzebne integracje i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Systemy%20rezerwacji#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
