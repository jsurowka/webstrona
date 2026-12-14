import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconFilter, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../../aplikacje/systemy-rezerwacji/booking.css';
import '../../aplikacje/dashboardy-i-raporty/dashboard.css';
import '../../aplikacje/aplikacje-webowe/web-app.css';
import '../../aplikacje/automatyzacja-procesow/automation.css';
import './analityka-internetowa.css';

export const metadata: Metadata = {
  title: 'Analityka internetowa dla firm | Web-Boost',
  description: 'Analityka internetowa: plan pomiaru, konfiguracja zdarzeń i konwersji, weryfikacja danych oraz raportowanie wyników.',
  alternates: { canonical: '/pozycjonowanie/analityka-internetowa' },
};

const features = [
  { title: 'Ruch i jego źródła', text: 'Sprawdzamy, skąd użytkownicy trafiają na stronę i które kanały wspierają cele firmy.', icon: IconChartBar },
  { title: 'Zdarzenia i konwersje', text: 'Ustalamy istotne działania, np. wysłanie formularza, kliknięcie telefonu lub zakup.', icon: IconCircleCheck },
  { title: 'Ścieżki użytkowników', text: 'Analizujemy dostępne dane o korzystaniu ze strony i miejscach, które warto usprawnić.', icon: IconRoute },
  { title: 'Raporty i decyzje', text: 'Porządkuję wskaźniki i przedstawiam wnioski dopasowane do uzgodnionych celów.', icon: IconFileText },
];
const deliverables = [
  ['Cele i plan pomiaru', 'Poznaję Twoją firmę i ustalamy działania, które warto mierzyć oraz sposób ich weryfikacji.', IconUsers],
  ['Audyt konfiguracji', 'Sprawdzam istniejące narzędzia, zdarzenia i potencjalne problemy z pomiarem.', IconSettings],
  ['Wdrożenie i testy', 'Konfiguruję uzgodnione tagi i zdarzenia, a następnie sprawdzam ich działanie.', IconCode],
  ['Raport i omówienie', 'Przekazuję dokumentację lub raport w uzgodnionym zakresie oraz omawiam wyniki i ograniczenia.', IconCircleCheck],
] as const;
const preparation = [
  ['Cele i strona', 'Wskaż stronę, najważniejsze cele i działania użytkowników, które chcesz obserwować.', IconLink],
  ['Narzędzia i integracje', 'Przygotuj informacje o CMS, istniejących narzędziach analitycznych i integracjach reklamowych.', IconDatabase],
  ['Dostępy do kont', 'Na właściwym etapie udostępnij uzgodnione konta analityczne i menedżera tagów z odpowiednimi uprawnieniami.', IconKey],
  ['Zgody i testowanie', 'Przygotuj informacje o mechanizmie zgód, kontakt do opiekuna strony oraz możliwość bezpiecznego testowania.', IconShieldCheck],
] as const;
const steps = [
  { title: 'Rozmowa i cele', text: 'Poznaję Twoją firmę, stronę i decyzje, które mają wspierać dane.', icon: IconMessageCircle },
  { title: 'Plan i audyt', text: 'Ustalamy zdarzenia, narzędzia, zakres i sprawdzamy istniejącą konfigurację.', icon: IconRoute },
  { title: 'Konfiguracja i testy', text: 'Wdrażam uzgodniony pomiar i sprawdzam działanie zdarzeń.', icon: IconCode },
  { title: 'Raport i omówienie', text: 'Przekazuję wyniki testów i wyjaśniam sposób korzystania z danych.', icon: IconCircleCheck },
];
const timeline = [
  ['Przygotowanie i dostępy', 'Ustalamy cele, zakres, potrzebne konta i osoby odpowiedzialne.'],
  ['Audyt i plan pomiaru', 'Sprawdzam istniejącą konfigurację oraz uzgadniam zdarzenia i najważniejsze wskaźniki.'],
  ['Wdrożenie i testy', 'Konfiguruję uzgodnione narzędzia i weryfikuję działanie pomiaru oraz mechanizmów zgód w ustalonym zakresie.'],
  ['Raport i dalszy rozwój', 'Omawiam konfigurację, ograniczenia danych i możliwości dalszej analizy lub monitorowania.'],
];
const questions = [
  ['Czym jest analityka internetowa?', 'To zbieranie i analiza danych o korzystaniu ze strony, aby lepiej rozumieć źródła ruchu, działania użytkowników i efekty wybranych działań marketingowych.'],
  ['Jakie narzędzia możesz skonfigurować?', 'Zależnie od potrzeb możemy wykorzystać Google Analytics 4, Google Tag Manager, Search Console lub inne uzgodnione narzędzie. Dobór zależy od celów, technologii i preferencji klienta.'],
  ['Czym są zdarzenia i konwersje?', 'Zdarzenie opisuje określone działanie, np. kliknięcie lub wysłanie formularza. Wybrane zdarzenia istotne dla firmy można oznaczyć jako kluczowe działania lub konwersje w używanym narzędziu.'],
  ['Czy dane pokażą wszystkie wizyty i zapytania?', 'Nie zawsze. Na pomiar wpływają zgody użytkowników, blokady przeglądarki, konfiguracja, awarie i ograniczenia narzędzi. Wyniki należy interpretować z uwzględnieniem tych ograniczeń.'],
  ['Czy usługa obejmuje kwestie prywatności?', 'W uzgodnionym zakresie sprawdzam techniczną konfigurację mechanizmu zgód i tagów. Obowiązki informacyjne, podstawy prawne i treść dokumentów wymagają decyzji właściciela oraz odpowiedniej konsultacji.'],
  ['Czy po wdrożeniu otrzymam raport?', 'Tak, zakres dokumentacji lub raportu i sposób omówienia ustalamy przed rozpoczęciem. Stałe raportowanie i dalszą opiekę można uzgodnić osobno.'],
  ['Ile kosztuje i jak długo trwa współpraca?', 'Zależy to od liczby zdarzeń, narzędzi, integracji, dostępu do kont i zakresu raportowania. Wycenę i harmonogram przygotuję po poznaniu potrzeb.'],
];
const extras = [
  { title: 'Instrukcja pomiaru', text: 'Otrzymasz objaśnienie uzgodnionych zdarzeń i wskazówki, gdzie szukać najważniejszych danych.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy konfigurację, ograniczenia pomiaru i Twoje pytania dotyczące raportów.', icon: IconMessageCircle },
  { title: 'Plan dalszego rozwoju', text: 'Otrzymasz propozycje kolejnych analiz lub usprawnień dopasowanych do potrzeb firmy.', icon: IconRoute },
];

export default function WebAnalyticsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page web-analytics-service">
      <ServiceBreadcrumb name="Analityka internetowa" path="/pozycjonowanie/analityka-internetowa" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Analityka internetowa: planowanie pomiaru, konfiguracja, weryfikacja i interpretacja danych."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Analityka internetowa</Label><h1>Lepsze decyzje zaczynają się od <span>dobrych danych.</span></h1><p>Pomagam mierzyć ruch i działania na stronie, porządkować dane oraz wyciągać z nich wnioski przydatne w rozwoju firmy.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Plan pomiaru</span><span>Zdarzenia i konwersje</span><span>Raporty i wnioski</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>ANALITYKA INTERNETOWA</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>CELE</small><strong>Co chcemy mierzyć?</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>POMIAR</small><strong>Ruch i działania</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>ANALIZA</small><strong>Wnioski i rozwój</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Analityka internetowa</Label><h2>Od ruchu na stronie do konkretnych <span>wniosków.</span></h2></div><p>Mierzymy to, co pomaga podejmować decyzje: skąd przychodzą odbiorcy, jak korzystają ze strony i jakie działania wykonują.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od planu pomiaru do użytecznych <span>raportów.</span></h2></div><p>Przed rozpoczęciem ustalamy cele biznesowe, zdarzenia, narzędzia, dostęp do kont i zakres raportowania.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres konfiguracji, testów, raportowania i dalszej współpracy ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Narzędzia i pomiar</Label><h2>Dane dopasowane do Twoich <span>celów.</span></h2></div><p>Dobór narzędzi zależy od strony, celów, istniejącej konfiguracji i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Konfiguracja</span><h3>Narzędzia i zdarzenia</h3><p>W zależności od projektu konfiguruję Google Analytics 4 i Google Tag Manager lub pracuję na wybranym narzędziu. Ustalamy zdarzenia, np. wysłanie formularza, kliknięcie telefonu czy zakup.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dane i prywatność</span><h3>Przemyślany zakres pomiaru</h3><p>Weryfikuję konfigurację tagów, mechanizmów zgód i przesyłanych danych w uzgodnionym zakresie. Dobór narzędzi oraz zasady przetwarzania danych ustalamy z właścicielem strony i jego doradcą.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Ustalamy wskaźniki odpowiadające celom firmy, np. źródła ruchu, zgłoszenia i zakupy. Dane mogą być niepełne z powodu ustawień zgód, blokad przeglądarki i ograniczeń narzędzi.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba stron, zdarzeń i integracji, stan istniejącej konfiguracji, technologia witryny oraz zakres testów i raportowania.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Analityka i SEO — jak się <span>uzupełniają?</span></h2></div><div><p>Analityka pomaga ocenić ruch i działania na stronie, a SEO wspiera jej widoczność w wynikach wyszukiwania. Razem pomagają ocenić, które działania przyciągają wartościowych odbiorców.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak wdrażam <span>analitykę?</span></h2></div><p>Harmonogram zależy od liczby zdarzeń, narzędzi, integracji oraz dostępności kont i środowiska testowego.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Termin mogą wydłużyć brak dostępów, zmiany na stronie, ograniczenia platformy lub narzędzi zewnętrznych, trudności z testowaniem i zmiana zakresu.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="web-analytics-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="web-analytics-extras-title">Więcej niż same <span>liczby.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>analityka internetowa?</span></h2><p>Koszt zależy od liczby zdarzeń i integracji, stanu konfiguracji oraz zakresu testów i raportowania. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Analityka internetowa</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Analityka%20internetowa#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
