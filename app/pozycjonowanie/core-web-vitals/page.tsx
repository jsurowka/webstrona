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
import './core-web-vitals.css';

export const metadata: Metadata = {
  title: 'Core Web Vitals – optymalizacja strony | Web-Boost',
  description: 'Core Web Vitals: analiza LCP, INP i CLS, diagnoza problemów oraz optymalizacja strony i pomiar efektów.',
  alternates: { canonical: '/pozycjonowanie/core-web-vitals' },
};

const features = [
  { title: 'LCP — ładowanie', text: 'Largest Contentful Paint mierzy czas wyświetlenia największego elementu treści w widocznym obszarze strony.', icon: IconRocket },
  { title: 'INP — interakcje', text: 'Interaction to Next Paint opisuje szybkość reakcji strony na interakcje użytkownika podczas wizyty.', icon: IconAdjustments },
  { title: 'CLS — stabilność', text: 'Cumulative Layout Shift mierzy nieoczekiwane przesunięcia elementów podczas korzystania ze strony.', icon: IconLayoutGrid },
  { title: 'Kontekst pomiaru', text: 'Sprawdzam dostępne dane rzeczywistych użytkowników i wyniki testów na urządzeniach mobilnych oraz komputerach.', icon: IconChartBar },
];
const deliverables = [
  ['Pomiar i analiza', 'Sprawdzam dostępne dane użytkowników i wykonuję testy wybranych typów podstron.', IconChartBar],
  ['Diagnoza problemów', 'Identyfikuję potencjalne przyczyny wolnego ładowania, opóźnień i przesunięć układu.', IconSettings],
  ['Plan i usprawnienia', 'Przygotowuję priorytety i wdrażam uzgodnione zmiany lub przekazuję rekomendacje zespołowi.', IconCode],
  ['Weryfikacja i raport', 'Porównuję wyniki po zmianach oraz omawiam ograniczenia i możliwe dalsze działania.', IconCircleCheck],
] as const;
const preparation = [
  ['Adresy i cele', 'Wskaż stronę, najważniejsze podstrony oraz problemy zauważone przez użytkowników.', IconLink],
  ['Technologia i hosting', 'Przygotuj informacje o systemie, hostingu, CDN i istotnych integracjach zewnętrznych.', IconDatabase],
  ['Dostępy do danych', 'Jeżeli są dostępne, udostępnij uzgodnione raporty PageSpeed Insights, Search Console lub analitykę.', IconChartBar],
  ['Dostępy techniczne', 'Na właściwym etapie przygotuj uzgodniony dostęp do CMS, kodu i środowiska testowego oraz kontakt do opiekuna strony.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i pomiar', text: 'Poznaję stronę i sprawdzam dostępne dane oraz cele.', icon: IconMessageCircle },
  { title: 'Diagnoza i plan', text: 'Ustalam przyczyny problemów, priorytety i zakres prac.', icon: IconRoute },
  { title: 'Uzgodnione zmiany', text: 'Wdrażam wybrane usprawnienia lub przekazuję rekomendacje zespołowi.', icon: IconCode },
  { title: 'Testy i omówienie', text: 'Weryfikuję działanie strony i porównuję dostępne wyniki.', icon: IconCircleCheck },
];
const timeline = [
  ['Przygotowanie i dostępy', 'Ustalamy cele, zakres, ważne podstrony oraz potrzebne dostępy.'],
  ['Pomiary i diagnoza', 'Analizuję dane rzeczywistych użytkowników, jeśli są dostępne, i wykonuję testy laboratoryjne.'],
  ['Plan i wdrożenie', 'Omawiam priorytety oraz wprowadzam uzgodnione zmiany w dostępnym środowisku.'],
  ['Weryfikacja i raport', 'Testuję stronę po zmianach i omawiam wyniki oraz możliwości dalszego monitorowania.'],
];
const questions = [
  ['Czym są Core Web Vitals?', 'To zestaw wskaźników doświadczenia użytkownika: LCP dotyczy ładowania, INP reakcji na interakcje, a CLS stabilności układu.'],
  ['Jakie wyniki uznaje się za dobre?', 'Dla 75. percentyla wizyt zalecane progi to LCP do 2,5 s, INP do 200 ms i CLS do 0,1. Ocenę prowadzi się osobno dla urządzeń mobilnych i komputerów.'],
  ['Czym różnią się dane rzeczywiste od testu laboratoryjnego?', 'Dane rzeczywiste opisują wizyty użytkowników w różnych warunkach, a test laboratoryjny to pojedynczy pomiar w określonym środowisku. Wyniki mogą się różnić i wzajemnie uzupełniają diagnozę.'],
  ['Co jeśli strona ma zbyt mały ruch do danych CrUX?', 'Niektóre witryny lub adresy nie mają wystarczających danych. Wtedy korzystam z dostępnych testów laboratoryjnych i innych uzgodnionych pomiarów, zaznaczając ich ograniczenia.'],
  ['Czy możesz zagwarantować zielony wynik lub pierwsze miejsce w Google?', 'Nie. Na wyniki wpływają urządzenia, sieć, hosting i usługi zewnętrzne. Dobre wskaźniki nie gwarantują pozycji w wyszukiwarce; celem są uzgodnione, mierzalne usprawnienia.'],
  ['Kiedy będzie widać efekty?', 'Testy laboratoryjne można powtórzyć po wdrożeniu. Dane rzeczywiste są agregowane w czasie, dlatego ich zmiana nie jest natychmiastowa i zależy od liczby wizyt.'],
  ['Ile kosztuje i jak długo trwa współpraca?', 'Zależy to od technologii, liczby szablonów, skali problemów, dostępu do kodu i zakresu wdrożeń. Wycenę i harmonogram przygotuję po poznaniu witryny.'],
];
const extras = [
  { title: 'Czytelne rekomendacje', text: 'Otrzymasz objaśnienie wykrytych problemów, wykonanych zmian i ich priorytetów.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy pomiary, ich ograniczenia oraz Twoje pytania dotyczące wydajności.', icon: IconMessageCircle },
  { title: 'Plan dalszego rozwoju', text: 'Otrzymasz wskazówki dotyczące kolejnych usprawnień i obserwacji strony.', icon: IconRoute },
];

export default function CoreWebVitalsService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page core-web-vitals-service">
      <ServiceBreadcrumb name="Core Web Vitals" path="/pozycjonowanie/core-web-vitals" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Analiza i optymalizacja Core Web Vitals: poprawa ładowania, responsywności i stabilności strony."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Core Web Vitals</Label><h1>Strona, która działa <span>tak dobrze, jak wygląda.</span></h1><p>Analizuję i usprawniam ładowanie, responsywność i stabilność strony, aby korzystanie z niej było płynniejsze na różnych urządzeniach.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>LCP · ładowanie</span><span>INP · interakcje</span><span>CLS · stabilność</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>CORE WEB VITALS</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>POMIAR</small><strong>Dane użytkowników</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>DIAGNOZA</small><strong>Przyczyny problemów</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>OPTYMALIZACJA</small><strong>Zmiany i weryfikacja</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Core Web Vitals</Label><h2>Trzy wskaźniki, jedno lepsze <span>doświadczenie.</span></h2></div><p>Core Web Vitals opisują ładowanie, reakcję na interakcje i stabilność układu. Analizuję je w kontekście rzeczywistych potrzeb Twojej witryny.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomiaru do sprawniejszej <span>strony.</span></h2></div><p>Przed rozpoczęciem ustalamy analizowane podstrony, dostępne dane, zakres zmian i sposób ich weryfikacji.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres wdrożeń, dostępów i ewentualnego dalszego monitorowania ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Pomiary i technologia</Label><h2>Wyniki, które mają <span>znaczenie.</span></h2></div><p>Łączę dostępne dane od użytkowników z testami laboratoryjnymi, aby znaleźć przyczyny problemów i dobrać usprawnienia.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dane rzeczywiste i testowe</span><h3>Jak mierzę wydajność?</h3><p>Sprawdzam dostępne dane użytkowników w PageSpeed Insights, CrUX lub Search Console oraz wykonuję testy laboratoryjne. Przy małym ruchu dane rzeczywiste mogą być niedostępne.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dobór usprawnień</span><h3>Zmiany dopasowane do strony</h3><p>W zależności od diagnozy optymalizuję obrazy, ładowanie zasobów, kod i stabilność układu. Możliwości zależą od technologii, hostingu oraz usług zewnętrznych.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Porównuję wyniki przed zmianami i po nich, oddzielnie dla danych laboratoryjnych i — jeśli są dostępne — danych rzeczywistych. Agregowane dane użytkowników potrzebują czasu, aby odzwierciedlić zmiany.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba szablonów i podstron, technologia strony, skala problemów, możliwości hostingu, integracje oraz dostęp do kodu i środowiska testowego.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Core Web Vitals a szersza <span>wydajność.</span></h2></div><div><p>Core Web Vitals skupiają się na trzech aspektach doświadczenia użytkownika. Szersza optymalizacja wydajności może obejmować również serwer, zasoby i architekturę strony — zakres dobieramy do diagnozy.</p><a className="firm-outline" href="/strony-www/optymalizacja-wydajnosci">Poznaj optymalizację wydajności <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega <span>optymalizacja?</span></h2></div><p>Harmonogram ustalamy po analizie strony, liczby szablonów, technologii oraz dostępu do kodu i środowiska testowego.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Termin mogą wydłużyć brak dostępów, ograniczenia hostingu lub platformy, zależności od dostawców zewnętrznych, nieprzewidziane błędy i zmiana zakresu.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="core-web-vitals-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="core-web-vitals-extras-title">Więcej niż wynik <span>testu.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje optymalizacja <span>Core Web Vitals?</span></h2><p>Koszt zależy od liczby szablonów, technologii, skali problemów i zakresu wdrożeń. Po wstępnej rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Core Web Vitals</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Core%20Web%20Vitals#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
