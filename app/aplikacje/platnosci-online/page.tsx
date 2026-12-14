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
import './payments.css';

export const metadata: Metadata = {
  title: 'Integracja płatności online dla firm | Web-Boost',
  description: 'Integruję płatności online ze sklepami i aplikacjami. Poznaj etapy wdrożenia, testy transakcji, dobór operatora i sposób wyceny.',
  alternates: { canonical: '/aplikacje/platnosci-online' },
};

const features = [
  { title: 'Płatności w Twoim serwisie', text: 'Łączę sklep, stronę lub aplikację z wybranym operatorem zgodnie z uzgodnionym scenariuszem zakupu.', icon: IconLink },
  { title: 'Dopasowane metody płatności', text: 'Możemy uwzględnić np. przelewy online, BLIK czy karty, zależnie od oferty operatora i aktywacji usługi.', icon: IconAdjustments },
  { title: 'Statusy i potwierdzenia', text: 'Planuję obsługę potwierdzeń oraz odpowiednie statusy zamówienia po otrzymaniu informacji od operatora.', icon: IconCircleCheck },
  { title: 'Testy i wyjątki', text: 'Sprawdzam uzgodnione scenariusze, takie jak płatność odrzucona, anulowana lub ponowiona.', icon: IconShieldCheck },
];
const deliverables = [
  ['Analiza i wybór rozwiązania', 'Poznaję model sprzedaży, technologię serwisu, potrzeby klientów oraz wymagania wybranego operatora.', IconUsers],
  ['Projekt procesu płatności', 'Ustalamy sposób przekierowania, statusy, potwierdzenia, wyjątki i zakres obsługi zwrotów.', IconRoute],
  ['Integracja i konfiguracja', 'Łączę serwis z operatorem za pomocą uzgodnionej wtyczki lub dostępnego API i konfiguruję połączenie.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze w środowisku testowym oraz pomagam przygotować uruchomienie płatności.', IconCircleCheck],
] as const;
const preparation = [
  ['Serwis i oferta', 'Przygotuj informacje o sklepie lub aplikacji, sprzedawanych produktach i sposobie składania zamówień.', IconLayoutGrid],
  ['Operator i konto', 'Wybierz operatora lub omówmy kryteria wyboru; przygotuj konto i przejdź weryfikację wymaganą przez dostawcę.', IconUsers],
  ['Dostępy i dokumentacja', 'Na właściwym etapie przygotuj bezpieczny dostęp do serwisu, konta testowego i dokumentacji integracji.', IconKey],
  ['Metody i procesy', 'Określ potrzebne metody płatności, waluty, obsługę statusów i zwrotów oraz osoby podejmujące decyzje.', IconAdjustments],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję serwis, model sprzedaży i oczekiwane metody płatności.', icon: IconMessageCircle },
  { title: 'Dobór i plan', text: 'Ustalamy operatora, sposób integracji, statusy i wymagane scenariusze.', icon: IconRoute },
  { title: 'Integracja', text: 'Łączę serwis z operatorem oraz konfiguruję uzgodnione funkcje.', icon: IconCode },
  { title: 'Testy i wdrożenie', text: 'Sprawdzam uzgodnione scenariusze i pomagam uruchomić płatności.', icon: IconRocket },
];
const timeline = [
  ['Analiza i wybór operatora', 'Ustalamy metody, wymagania operatora, zakres integracji i warunki współpracy.'],
  ['Przygotowanie kont i dostępów', 'Klient zakłada konto u operatora i przechodzi wymaganą weryfikację; przygotowujemy środowisko testowe.'],
  ['Integracja i konfiguracja', 'Łączę serwis z operatorem i konfiguruję uzgodnione statusy oraz powiadomienia.'],
  ['Testy i uruchomienie', 'Sprawdzam scenariusze testowe i po aktywacji operatora pomagam uruchomić płatności produkcyjne.'],
];
const questions = [
  ['Jakie metody płatności mogę udostępnić?', 'W zależności od operatora, kraju, umowy i aktywowanych usług mogą to być np. przelewy online, BLIK lub karty. Dostępność sprawdzamy przed wdrożeniem.'],
  ['Czy muszę mieć konto u operatora?', 'Tak, zwykle potrzebne jest konto sprzedawcy i przejście weryfikacji operatora. Warunki, wymagane dokumenty i czas aktywacji ustala dostawca.'],
  ['Czy można obsługiwać zwroty i anulowania?', 'Możliwości zależą od operatora i technologii serwisu. Ustalimy, czy zwroty będą obsługiwane w panelu operatora, czy także w integrowanym systemie.'],
  ['Czy można wdrożyć płatności cykliczne?', 'Jeśli operator obsługuje odpowiednią usługę, możemy uwzględnić ją w projekcie. Zakres, warunki i obsługę zmian subskrypcji ustalamy indywidualnie.'],
  ['Jak sprawdzane są statusy płatności?', 'Sposób potwierdzania statusów dobieramy do dokumentacji operatora, np. z użyciem weryfikowanych powiadomień. Przekierowanie klienta samo w sobie nie musi potwierdzać zapłaty.'],
  ['Ile kosztuje i jak długo trwa integracja?', 'Zależy to od serwisu, operatora, zakresu funkcji, testów i czasu weryfikacji konta. Koszt wdrożenia wyceniam indywidualnie; prowizje operatora są ustalane osobno.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z uzgodnionego rozwiązania i postępowania w opisanych sytuacjach.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o obsłudze płatności i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan rozwoju płatności', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do potrzeb Twojej firmy.', icon: IconRoute },
];

export default function PaymentsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page payments-service">
      <ServiceBreadcrumb name="Płatności online" path="/aplikacje/platnosci-online" category={{name:'Aplikacje',path:'/aplikacje'}} description="Integracja płatności online ze sklepami, stronami i aplikacjami internetowymi."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Płatności online</Label><h1>Wygodne płatności. <span>Prostszy zakup.</span></h1><p>Integruję płatności online ze sklepami i aplikacjami, dopasowując proces do Twojej oferty oraz wybranego operatora.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Dobór operatora</span><span>Integracja</span><span>Testy płatności</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>PROCES PŁATNOŚCI</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ZAMÓWIENIE</small><strong>Klient wybiera produkt</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>PŁATNOŚĆ</small><strong>Operator płatności</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>POTWIERDZENIE</small><strong>Status zamówienia</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Płatności online</Label><h2>Płatności dopasowane do Twojej <span>sprzedaży.</span></h2></div><p>Rozwiązanie dopasowujemy do serwisu, potrzeb klientów oraz możliwości i warunków operatora.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od wyboru do uruchomienia <span>płatności.</span></h2></div><p>Przed rozpoczęciem ustalamy metody płatności, zakres integracji, scenariusze testów i kryteria odbioru.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Prowizje, opłaty operatora, koszty usług zewnętrznych i dalszej opieki są ustalane osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Sposób integracji dobieram do technologii serwisu, dokumentacji operatora, zakresu funkcji i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy serwis ma gotową wtyczkę</span><h3>Gotowa integracja</h3><p>Wtyczka operatora może wystarczyć dla wspieranej platformy sklepowej. Sprawdzę zgodność, dostępne metody i zakres konfiguracji.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy serwis ma indywidualne potrzeby</span><h3>Integracja przez API</h3><p>Dla dedykowanej aplikacji możemy wykorzystać API operatora i jego bezpieczne komponenty płatnicze. Sposób wdrożenia zależy od dokumentacji i wymagań dostawcy.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i obsługą błędów?</strong><p>Planuję weryfikację powiadomień operatora, kontrolę kwoty i statusu oraz obsługę błędów i ponowień. Dane płatnicze są obsługiwane zgodnie z wybranym modelem integracji i wymaganiami operatora.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Technologia serwisu, operator, liczba metod płatności, statusy, zwroty, płatności cykliczne, zakres testów i czas weryfikacji konta.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Gotowe narzędzie czy rozwiązanie <span>dedykowane?</span></h2></div><div><p>Gotowa wtyczka może wystarczyć dla standardowego sklepu. Integrację przez API warto rozważyć przy dedykowanym serwisie lub niestandardowym procesie. Wybór zależy od platformy, funkcji i możliwości operatora.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak wdrażam <span>płatności?</span></h2></div><p>Harmonogram ustalamy po poznaniu serwisu, operatora, zakresu funkcji i dostępów. Wpływ na termin ma również weryfikacja konta przez operatora.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="payments-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="payments-extras-title">Więcej niż gotowa <span>integracja.</span></h2></div><p>Po wdrożeniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z rozwiązania i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje wdrożenie <span>płatności?</span></h2><p>Koszt zależy od technologii serwisu, operatora, metod płatności i zakresu testów. Po rozmowie przygotuję indywidualną wycenę wdrożenia.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Płatności online</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=P%C5%82atno%C5%9Bci%20online#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
