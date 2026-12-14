import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconCircleCheck, IconCode, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconLink, IconLock, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUserCircle, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../systemy-rezerwacji/booking.css';
import './client-panel.css';

export const metadata: Metadata = {
  title: 'Panele klienta dla firm | Web-Boost',
  description: 'Projektuję panele klienta dopasowane do sposobu współpracy firmy. Poznaj możliwości, etapy realizacji i sposób wyceny.',
  alternates: { canonical: '/aplikacje/panele-klienta' },
};

const features = [
  { title: 'Dostęp po zalogowaniu', text: 'Ustalamy sposób logowania i zakres informacji dostępnych poszczególnym użytkownikom.', icon: IconLock },
  { title: 'Informacje w jednym miejscu', text: 'Panel może przedstawiać uzgodnione dokumenty, statusy, dane lub historię współpracy.', icon: IconFileText },
  { title: 'Wygoda na różnych ekranach', text: 'Projektuję uzgodnione widoki z myślą o korzystaniu na telefonie i komputerze.', icon: IconDeviceMobile },
  { title: 'Funkcje i integracje', text: 'Zakres działań klienta oraz połączenia z innymi systemami dobieramy do Twoich potrzeb.', icon: IconLink },
];
const deliverables = [
  ['Analiza potrzeb', 'Poznaję sposób współpracy z klientami, zakres udostępnianych informacji oraz potrzeby zespołu.', IconUsers],
  ['Projekt interfejsu', 'Planuję uzgodnione widoki, ścieżki użytkowników, role oraz sposób prezentacji informacji.', IconPalette],
  ['Budowa i integracje', 'Wdrażam uzgodnione funkcje, sposób logowania oraz przewidziane połączenia z innymi narzędziami.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze i poziomy dostępu oraz pomagam uruchomić panel po akceptacji.', IconCircleCheck],
] as const;
const preparation = [
  ['Proces i cele', 'Opis obecnego sposobu obsługi klientów, trudności oraz działań, które ma ułatwiać panel.', IconLayoutGrid],
  ['Użytkownicy i role', 'Informacje o grupach użytkowników, ich zadaniach i potrzebnym zakresie dostępu.', IconUsers],
  ['Treści i dokumenty', 'Przykładowe informacje, dokumenty i statusy oraz wskazanie ich źródeł i osób odpowiedzialnych za aktualizację.', IconFileText],
  ['Dostępy i integracje', 'W odpowiednim momencie dostęp do obecnych narzędzi i dokumentacji systemów przeznaczonych do integracji.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję Twoją firmę, klientów i sposób współpracy.', icon: IconMessageCircle },
  { title: 'Plan i projekt', text: 'Ustalamy informacje, role, widoki i funkcje potrzebne na start.', icon: IconPalette },
  { title: 'Budowa i integracje', text: 'Wdrażam uzgodnione funkcje i połączenia z innymi narzędziami.', icon: IconCode },
  { title: 'Testy i uruchomienie', text: 'Sprawdzam uzgodnione scenariusze i pomagam uruchomić panel.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy proces, dane, role, funkcje, integracje i odpowiedzialność za materiały.'],
  ['Struktura i projekt', 'Planuję widoki oraz ścieżki użytkowników; omawiamy projekt i uzgodnione poprawki.'],
  ['Budowa i integracje', 'Wdrażam zaakceptowany panel i połączenia przewidziane w zakresie.'],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze logowania, role i działanie panelu przed uruchomieniem.'],
];
const questions = [
  ['Czym jest panel klienta?', 'To indywidualna przestrzeń online, w której klient po zalogowaniu może korzystać z uzgodnionych informacji i funkcji związanych ze współpracą.'],
  ['Czy każdy klient może widzieć inne dane?', 'Tak, jeśli uzgodnimy taki zakres. Przed wyceną określimy role i zasady dostępu oraz sposób przypisania informacji do kont.'],
  ['Czy panel może udostępniać dokumenty i statusy?', 'Tak. Możemy zaplanować dostęp do dokumentów, statusów lub historii współpracy. Ustalimy źródła danych i sposób ich aktualizacji.'],
  ['Czy panel może łączyć się z innymi systemami?', 'Tak, w uzgodnionym zakresie. Możliwość, kierunek wymiany danych i koszt zależą od narzędzi, dostępności API oraz warunków dostawców.'],
  ['Ile kosztuje i jak długo powstaje panel?', 'Cena i termin zależą od liczby funkcji i ról, sposobu logowania, integracji oraz przygotowania danych. Wycenę i harmonogram przygotuję po poznaniu zakresu.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji panelu i zarządzania dostępem.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze panelu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju panelu', text: 'Przygotuję propozycje kolejnych działań dopasowanych do sposobu współpracy z klientami.', icon: IconRoute },
];

export default function ClientPanelService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page client-panel-service">
      <ServiceBreadcrumb name="Panele klienta" path="/aplikacje/panele-klienta" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie paneli klienta dopasowanych do sposobu współpracy i potrzeb firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Panele klienta</Label><h1>Współpraca w jednym <span>miejscu.</span></h1><p>Projektuję panele klienta, które porządkują dostęp do uzgodnionych informacji, dokumentów i działań związanych ze współpracą.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o panelu <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Dostęp po zalogowaniu</span><span>Informacje i dokumenty</span><span>Możliwość integracji</span></div></div>
        <div className="booking-visual client-panel-visual" aria-hidden="true"><div className="booking-back"/><div className="booking-window"><div className="booking-bar"><span/><span/><span/><i/></div><div className="booking-body"><div className="booking-copy"><small>STREFA KLIENTA</small><strong>Twoje sprawy.<br/><em>Jedno miejsce.</em></strong><span/><span/><b>Poznaj panel <IconArrowUpRight size={14}/></b></div><div className="client-panel-card"><div className="client-panel-card-top"><IconUserCircle size={18}/><span>Twoja przestrzeń</span></div><div className="client-panel-card-body"><div><IconFileText size={18}/><span>Dokumenty</span></div><div><IconCircleCheck size={18}/><span>Statusy</span></div><div><IconMessageCircle size={18}/><span>Wiadomości</span></div></div></div></div><div className="booking-footer"><span>Informacje</span><span>Dokumenty</span><span>Kontakt</span></div></div><div className="booking-badge"><IconLock size={38} stroke={1.25}/></div><span className="booking-node booking-node-one"/><span className="booking-node booking-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Panel klienta</Label><h2>Wygodniejszy dostęp do <span>współpracy.</span></h2></div><p>Panel planujemy wokół informacji i działań, które są potrzebne Twoim klientom oraz zespołowi.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od potrzeb do działającego <span>panelu.</span></h2></div><p>Przed rozpoczęciem ustalamy użytkowników, role, funkcje, integracje i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty narzędzi zewnętrznych, przygotowanie i migracja danych, dodatkowe integracje oraz dalsza opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Rozwiązanie dopasowane do Twojej <span>firmy.</span></h2></div><p>Technologię dobieramy do sposobu współpracy, preferencji klienta, potrzebnych integracji, budżetu i złożoności projektu.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy wystarczą gotowe możliwości</span><h3>Gotowe narzędzia</h3><p>Istniejąca platforma może sprawdzić się przy standardowych potrzebach. Uzgodnimy możliwości konfiguracji, ograniczenia i koszty usług.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Rozwiązanie dedykowane</h3><p>Przy bardziej złożonych procesach możemy zaplanować panel, np. z interfejsem Next.js oraz odpowiednio dobranym zapleczem i bazą danych.</p></article></div><div className="firm-info-strip"><strong>Co z logowaniem, danymi i integracjami?</strong><p>Ustalimy sposób uwierzytelniania, role i zasady dostępu oraz potrzebne połączenia. Możliwości, kierunek wymiany danych i koszty zależą od narzędzi i uzgodnionego zakresu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba funkcji i ról, sposób logowania, źródła informacji, integracje, migracja danych i gotowość materiałów. Ustalimy również koszty usług zewnętrznych.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy panel <span>dedykowany?</span></h2></div><div><p>Gotowe rozwiązanie może wystarczyć przy standardowych potrzebach. Panel dedykowany warto rozważyć, gdy proces lub integracje wymagają większego dopasowania. Dobór ustalimy po poznaniu projektu.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje panel <span>klienta?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu procesu, funkcji, integracji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na dane, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i przygotowanie migracji mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="client-panel-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="client-panel-extras-title">Więcej niż gotowy <span>panel.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z panelu i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym panelem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje panel <span>klienta?</span></h2><p>Koszt zależy od funkcji, sposobu logowania, integracji, danych i potrzebnych ról. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Panel klienta</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, potrzebne integracje i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Panele%20klienta#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
