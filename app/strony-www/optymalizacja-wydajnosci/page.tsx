import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconBrowser, IconChartBar, IconCircleCheck, IconCode, IconDeviceMobile, IconFileText, IconGauge, IconKey, IconLayoutGrid, IconMessageCircle, IconPhoto, IconPlus, IconRocket, IconRoute, IconSearch, IconShieldCheck, IconStack2 } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './performance.css';

export const metadata: Metadata = {
  title: 'Optymalizacja wydajności stron internetowych | Web-Boost',
  description: 'Analizuję i optymalizuję wydajność stron internetowych. Poznaj zakres pomiarów, możliwe usprawnienia oraz etapy współpracy.',
  alternates: { canonical: '/strony-www/optymalizacja-wydajnosci' },
};

const features = [
  { title: 'Pomiary i diagnoza', text: 'Sprawdzam wskazane widoki i szukam czynników, które mogą spowalniać ich działanie.', icon: IconSearch },
  { title: 'Ładowanie treści', text: 'Analizuję obrazy, czcionki i inne zasoby, aby dobrać usprawnienia do konkretnej strony.', icon: IconBrowser },
  { title: 'Wygoda korzystania', text: 'Przyglądam się szybkości reakcji oraz stabilności układu na różnych urządzeniach.', icon: IconDeviceMobile },
  { title: 'Weryfikacja zmian', text: 'Po uzgodnionych pracach ponownie sprawdzam stronę i omawiam wyniki oraz dalsze możliwości.', icon: IconChartBar },
];
const deliverables = [
  ['Analiza i pomiar', 'Ustalamy cele oraz widoki do sprawdzenia. Analizuję dostępne wyniki i możliwe przyczyny problemów.', IconSearch],
  ['Plan usprawnień', 'Przedstawiam proponowane działania i ustalamy ich priorytety oraz zakres prac.', IconLayoutGrid],
  ['Wdrożenie zmian', 'W uzgodnionym zakresie wprowadzam usprawnienia, np. dotyczące zasobów, kodu lub konfiguracji.', IconCode],
  ['Testy i podsumowanie', 'Sprawdzam uzgodnione funkcje i porównuję pomiary, opisując wykonane zmiany oraz ograniczenia.', IconCircleCheck],
] as const;
const preparation = [
  ['Adres i cel', 'Adres strony, wskazanie najważniejszych podstron oraz informacje o zauważonych problemach.', IconBrowser],
  ['Technologia i funkcje', 'Informacje o platformie, hostingu, integracjach i elementach, które muszą działać po zmianach.', IconStack2],
  ['Dostępy i pomiary', 'W odpowiednim momencie dostęp do strony, hostingu lub repozytorium oraz dostępne raporty i dane o ruchu.', IconKey],
  ['Materiały i współpraca', 'Kontakt do osoby odpowiedzialnej za stronę oraz informacje o istniejących kopiach i środowisku testowym.', IconFileText],
] as const;
const steps = [
  { title: 'Rozmowa i pomiar', text: 'Poznaję stronę, cele i warunki, w których występują problemy.', icon: IconMessageCircle },
  { title: 'Analiza przyczyn', text: 'Sprawdzam uzgodnione widoki i przygotowuję propozycje działań.', icon: IconSearch },
  { title: 'Usprawnienia', text: 'Wprowadzam uzgodnione zmiany, dbając o zachowanie funkcji strony.', icon: IconCode },
  { title: 'Testy i podsumowanie', text: 'Ponownie sprawdzam stronę i omawiam wykonane prace oraz wyniki.', icon: IconCircleCheck },
];
const timeline = [
  ['Ustalenie zakresu', 'Określamy cele, podstrony, dostępne pomiary, środowisko i potrzebne dostępy.'],
  ['Analiza i plan', 'Sprawdzam przyczyny problemów i przedstawiam propozycje zmian do uzgodnienia.'],
  ['Wdrożenie usprawnień', 'Wprowadzam ustalone zmiany w zasobach, kodzie lub konfiguracji, zależnie od strony.'],
  ['Testy i podsumowanie', 'Sprawdzam uzgodnione funkcje oraz porównuję pomiary po zakończeniu prac.'],
];
const questions = [
  ['Co wpływa na szybkość strony?', 'Przyczyną mogą być m.in. duże obrazy, skrypty, sposób ładowania zasobów, konfiguracja serwera lub usługi zewnętrzne. Najpierw sprawdzam konkretną stronę, a zakres zmian ustalamy po analizie.'],
  ['Czym są Core Web Vitals?', 'To wskaźniki opisujące wybrane aspekty doświadczenia użytkownika, m.in. ładowanie głównej treści, reakcję na interakcje i stabilność układu. Analizujemy je tam, gdzie dostępne są odpowiednie dane.'],
  ['Czy zagwarantujesz 100 punktów w PageSpeed Insights?', 'Nie. Wynik może się różnić między pomiarami i zależy m.in. od urządzenia, sieci, hostingu, treści oraz zewnętrznych usług. Celem jest uzgodnione usprawnienie strony, a nie obietnica konkretnej liczby punktów.'],
  ['Dlaczego wyniki użytkowników i testu mogą się różnić?', 'Test laboratoryjny działa w określonych warunkach, a dane rzeczywistych użytkowników obejmują różne urządzenia i połączenia. Nie każda witryna ma wystarczająco dużo danych użytkowników do takiego porównania.'],
  ['Ile kosztuje i jak długo trwa optymalizacja?', 'Zależy to od technologii, liczby widoków, przyczyn problemów, dostępu do kodu i zakresu zmian. Wycenę i harmonogram przygotuję po poznaniu strony.'],
];
const extras = [
  { title: 'Wskazówki po optymalizacji', text: 'Otrzymasz wskazówki dotyczące uzgodnionych zmian i sposobów dbania o wydajność podczas aktualizowania strony.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po zakończeniu prac porozmawiamy o wynikach, wykonanych zmianach i Twoich pytaniach.', icon: IconMessageCircle },
  { title: 'Plan dalszego rozwoju', text: 'Przygotuję propozycje kolejnych działań dopasowanych do strony i ustalonych priorytetów.', icon: IconRoute },
];

export default function PerformanceService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page performance-service">
      <ServiceBreadcrumb name="Optymalizacja wydajności" path="/strony-www/optymalizacja-wydajnosci" description="Analiza i optymalizacja wydajności stron internetowych, obejmująca pomiary oraz uzgodnione usprawnienia."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Optymalizacja wydajności</Label><h1>Strona gotowa na <span>każde kliknięcie.</span></h1><p>Analizuję i usprawniam działanie stron internetowych, aby treści ładowały się sprawniej, a korzystanie z witryny było wygodniejsze.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o stronie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Pomiary i analiza</span><span>Uzgodnione usprawnienia</span><span>Weryfikacja zmian</span></div></div>
        <div className="performance-visual" aria-hidden="true"><div className="performance-back"/><div className="performance-window"><div className="performance-bar"><span/><span/><span/><i/></div><div className="performance-body"><div className="performance-copy"><small>WYDAJNOŚĆ STRONY</small><strong>Lepsze działanie.<br/><em>Lepsze doświadczenie.</em></strong><span/><span/><b>Poznaj możliwości <IconArrowUpRight size={14}/></b></div><div className="performance-panel"><div className="performance-panel-top"><IconChartBar size={18}/><span>Analiza strony</span></div><div className="performance-panel-body"><i/><span/><span/><b/></div></div></div><div className="performance-footer"><span>Pomiar</span><span>Zmiany</span><span>Testy</span></div></div><div className="performance-badge"><IconGauge size={38} stroke={1.25}/></div><span className="performance-node performance-node-one"/><span className="performance-node performance-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Wydajność strony</Label><h2>Sprawniejsze działanie, lepsze <span>doświadczenie.</span></h2></div><p>Optymalizację zaczynam od analizy strony. Dzięki temu możemy skupić się na zmianach, które mają znaczenie dla Twojej witryny.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomiaru do <span>usprawnień.</span></h2></div><p>Przed rozpoczęciem ustalamy widoki, cele, potrzebne dostępy i zakres zmian.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu i płatnych narzędzi, przebudowa strony, dodatkowe funkcje oraz stały monitoring i opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Analiza i pomiary</Label><h2>Rozwiązania dobrane do <span>strony.</span></h2></div><p>Zakres optymalizacji zależy od technologii, funkcji witryny, hostingu i wyników analizy.</p></div><div className="firm-tech-grid"><article><IconGauge className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Pomiary i doświadczenie</span><h3>Core Web Vitals i testy</h3><p>Sprawdzam ładowanie treści, reakcję na interakcje i stabilność układu. Zależnie od dostępności uwzględniam testy laboratoryjne oraz dane rzeczywistych użytkowników.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Możliwe usprawnienia</span><h3>Zasoby i konfiguracja</h3><p>Możliwe działania obejmują np. odpowiednie rozmiary obrazów, kolejność ładowania zasobów, ograniczenie zbędnych skryptów lub konfigurację pamięci podręcznej.</p></article></div><div className="firm-info-strip"><strong>Jak interpretować wyniki?</strong><p>Wyniki zależą od warunków pomiaru, urządzeń, treści, hostingu i zewnętrznych usług. Test laboratoryjny oraz dane użytkowników opisują różne warunki, a część czynników może pozostawać poza zakresem zmian.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowego raportu. Wspólnie ustalimy potrzebne informacje i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Technologia, liczba widoków, przyczyny problemów, dostęp do kodu i hostingu, integracje oraz zakres testów. Uzgodnimy też sposób zabezpieczenia zmian i odpowiedzialność za kopię zapasową.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Co dalej?</Label><h2>Optymalizacja czy przebudowa <span>strony?</span></h2></div><div><p>Czasem wystarczą uzgodnione usprawnienia istniejącej witryny. Gdy problem wynika z jej struktury lub ograniczeń technicznych, możemy omówić osobno wycenianą przebudowę.</p><div className="firm-actions"><a className="firm-outline" href="/strony-www/redesign-stron-internetowych">Poznaj redesign stron <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="firm-outline" href="/strony-www/strony-wordpress">Poznaj strony WordPress <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>zmian.</span></h2></div><p>Prace prowadzę etapami, tak abyś wiedział, co sprawdzamy i jakie działania ustalamy.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega <span>optymalizacja?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu strony, przyczyn problemów i zakresu prac.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i wstępne ustalenia możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na dostępy lub akceptacje, nieudokumentowane funkcje, ograniczenia hostingu, dodatkowe zmiany i integracje mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="performance-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="performance-extras-title">Więcej niż wykonane <span>zmiany.</span></h2></div><p>Po zakończeniu prac otrzymasz wskazówki i możliwość omówienia dalszych kroków.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówioną optymalizacją.</p><a href="/kontakt#formularz">Porozmawiajmy o Twojej stronie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje optymalizacja <span>strony?</span></h2><p>Koszt zależy od stanu witryny, przyczyn problemów i uzgodnionego zakresu zmian. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Optymalizacja wydajności</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy widoki do analizy, zakres prac i sposób porównania wyników.</p><a className="firm-button" href="/kontakt?pakiet=Optymalizacja%20wydajno%C5%9Bci#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
