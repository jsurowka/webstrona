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
import './saas.css';

export const metadata: Metadata = {
  title: 'Platformy SaaS – projektowanie i tworzenie | Web-Boost',
  description: 'Projektuję i tworzę platformy SaaS: od analizy produktu i MVP po płatności, wdrożenie i plan rozwoju. Poznaj zakres współpracy i wycenę.',
  alternates: { canonical: '/aplikacje/platformy-saas' },
};

const features = [
  { title: 'Konta i przestrzenie klientów', text: 'W uzgodnionym zakresie planujemy konta, role oraz dostęp do danych odpowiedni dla użytkowników i organizacji.', icon: IconUsers },
  { title: 'Plany i subskrypcje', text: 'Ustalamy warianty dostępu, limity funkcji i sposób zarządzania abonamentem dopasowany do modelu produktu.', icon: IconSettings },
  { title: 'Płatności cykliczne', text: 'Możemy zaplanować integrację z operatorem płatności obsługującym wybrane sposoby rozliczeń i zdarzenia subskrypcji.', icon: IconLink },
  { title: 'Rozwój produktu', text: 'Priorytetyzujemy funkcje i projektujemy pierwszą wersję tak, aby można było rozwijać ją po zebraniu opinii.', icon: IconRocket },
];
const deliverables = [
  ['Strategia i zakres MVP', 'Poznaję odbiorców, cel produktu, model biznesowy i funkcje niezbędne na start.', IconLayoutGrid],
  ['Projekt UI/UX', 'Planuję ścieżki rejestracji, korzystania z produktu i zarządzania kontem oraz uzgodnione widoki.', IconPalette],
  ['Budowa i integracje', 'Tworzę interfejs, logikę platformy i uzgodnione połączenia, np. z operatorem płatności.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze i pomagam przygotować produkt do uruchomienia.', IconCircleCheck],
] as const;
const preparation = [
  ['Problem i odbiorcy', 'Opisz potrzeby użytkowników, problem, który ma rozwiązać produkt, oraz sposób dotarcia do klientów.', IconUsers],
  ['Model i funkcje', 'Przygotuj założenia dotyczące planów, cen, okresu próbnego i funkcji najważniejszych w pierwszej wersji.', IconLayoutGrid],
  ['Materiały i decyzje', 'Zbierz materiały marki, inspiracje, przykładowe dane oraz wskaż osoby podejmujące decyzje.', IconFileText],
  ['Dostępy i integracje', 'Na właściwym etapie przygotuj konta, dostępy i dokumentację wybranych usług zewnętrznych.', IconKey],
] as const;
const steps = [
  { title: 'Analiza produktu', text: 'Poznaję odbiorców, problem, model biznesowy i cele platformy.', icon: IconMessageCircle },
  { title: 'Zakres i projekt', text: 'Ustalamy priorytety MVP, ścieżki użytkowników i projekt interfejsu.', icon: IconPalette },
  { title: 'Budowa platformy', text: 'Tworzę uzgodnione funkcje i integracje, konsultując kolejne etapy.', icon: IconCode },
  { title: 'Testy i start', text: 'Sprawdzam scenariusze i pomagam uruchomić pierwszą wersję produktu.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy odbiorców, model, funkcje MVP, integracje oraz priorytety projektu.'],
  ['Projekt UI/UX', 'Planuję strukturę i uzgodnione widoki; omawiamy projekt oraz poprawki.'],
  ['Development i integracje', 'Buduję zaakceptowane funkcje platformy i połączenia z usługami zewnętrznymi.'],
  ['Testy i wdrożenie', 'Sprawdzam uzgodnione scenariusze kont, dostępu i płatności oraz przygotowuję produkt do startu.'],
];
const questions = [
  ['Czym jest platforma SaaS?', 'To oprogramowanie udostępniane jako usługa, zwykle przez przeglądarkę. Dostęp może być oferowany np. w abonamencie, modelu freemium lub według wykorzystania.'],
  ['Czy muszę mieć gotową specyfikację?', 'Nie. Możemy zacząć od celu i opisu problemu, a następnie ustalić odbiorców, model produktu oraz zakres pierwszej wersji.'],
  ['Czy platforma może obsługiwać abonamenty i płatności?', 'Tak, jeśli uwzględnimy to w zakresie. Dobór operatora, plany, rozliczenia i obsługę zmian subskrypcji ustalamy przed wyceną.'],
  ['Czy mogę zacząć od MVP?', 'Tak. Pierwsza wersja może obejmować najważniejsze funkcje potrzebne do sprawdzenia pomysłu. Zakres MVP ustalamy indywidualnie.'],
  ['Ile kosztuje i jak długo powstaje SaaS?', 'Zależy to od zakresu funkcji, integracji, modelu dostępu, wymagań bezpieczeństwa i materiałów. Wycenę i harmonogram przygotowuję po analizie projektu.'],
  ['Co dzieje się po wdrożeniu?', 'Otrzymasz instrukcję, konsultację i plan rozwoju. Hosting, monitoring, aktualizacje i dalsza opieka są ustalane osobno.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionych funkcji platformy.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze produktu i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju platformy', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb produktu.', icon: IconRoute },
];

export default function SaasService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page saas-service">
      <ServiceBreadcrumb name="Platformy SaaS" path="/aplikacje/platformy-saas" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie i tworzenie platform SaaS dopasowanych do modelu biznesowego oraz potrzeb użytkowników."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Platformy SaaS</Label><h1>Twój pomysł na produkt. <span>Gotowy na rozwój.</span></h1><p>Projektuję i tworzę platformy SaaS, które pomagają zamienić pomysł w usługę dostępną dla Twoich klientów online.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Produkt SaaS</span><span>Subskrypcje</span><span>Plan rozwoju</span></div></div>
        <div className="booking-visual dashboard-visual" aria-hidden="true"><div className="booking-back"/><div className="booking-window"><div className="booking-bar"><span/><span/><span/><i/></div><div className="booking-body"><div className="booking-copy"><small>PLATFORMA SAAS</small><strong>Twój produkt.<br/><em>Gotowy na start.</em></strong><span/><span/><b>Odkryj platformę <IconArrowUpRight size={14}/></b></div><div className="dashboard-card"><div className="dashboard-card-top"><IconLayoutGrid size={18}/><span>Panel platformy</span></div><div className="dashboard-card-body"><div className="dashboard-card-lines"><i/><i/></div><div className="webapp-tiles"><i/><i/><i/><i/></div></div></div></div><div className="booking-footer"><span>Konta</span><span>Plany</span><span>Integracje</span></div></div><div className="booking-badge"><IconCode size={38} stroke={1.25}/></div><span className="booking-node booking-node-one"/><span className="booking-node booking-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Platformy SaaS</Label><h2>Produkt dopasowany do Twojego <span>modelu.</span></h2></div><p>Platformę planujemy wokół potrzeb użytkowników, założeń biznesowych i kolejnych etapów rozwoju.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do działającej <span>platformy.</span></h2></div><p>Przed rozpoczęciem ustalamy model produktu, funkcje MVP, integracje, etapy i podział zadań.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, operatora płatności, licencji, usług zewnętrznych i dalszej opieki ustalamy osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Technologię dobieram do funkcji, przewidywanej liczby użytkowników, budżetu, planów rozwoju i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy liczy się szybki start</span><h3>Gotowe rozwiązania</h3><p>Gotowe usługi logowania, płatności lub hostingu mogą skrócić realizację. Wspólnie omówimy ich ograniczenia, koszty, zależność od dostawców i możliwości rozwoju.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnego produktu</span><h3>Rozwiązanie dedykowane</h3><p>W zależności od projektu możemy wykorzystać np. Next.js i React oraz odpowiednio dobrane zaplecze, bazę danych i infrastrukturę chmurową. Ostateczny wybór zależy od potrzeb produktu i Twoich preferencji.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i utrzymaniem?</strong><p>Ustalamy sposób logowania, uprawnienia, izolację danych klientów, kopie zapasowe, monitoring i odpowiedzialność za utrzymanie. Zakres zabezpieczeń i opieki dopasowujemy do produktu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Zakres MVP, model abonamentów, role i izolacja danych, integracje, projekt interfejsu, wymagania bezpieczeństwa oraz dostępność materiałów i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>MVP czy rozbudowany <span>produkt?</span></h2></div><div><p>MVP pozwala rozpocząć od funkcji niezbędnych do weryfikacji pomysłu. Szerszy zakres ma sens, gdy potrzeby i wymagania są już dobrze poznane. Priorytety ustalimy wspólnie, uwzględniając budżet i cele.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>platforma SaaS?</span></h2></div><p>Harmonogram ustalamy indywidualnie po poznaniu zakresu MVP, modelu rozliczeń, integracji i dostępności materiałów oraz osób decyzyjnych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="saas-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="saas-extras-title">Więcej niż gotowa <span>platforma.</span></h2></div><p>Po uruchomieniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z platformy i zaplanować jej rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>platforma SaaS?</span></h2><p>Koszt zależy od zakresu MVP, modelu rozliczeń, integracji, projektu i wymagań technicznych. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Platformy SaaS</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Platformy%20SaaS#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
